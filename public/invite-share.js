// Invite sharing: WhatsApp / copy link with room code, and ?join=CODE deep link.
(function () {
  function roomCode() {
    var el = document.getElementById('hostCode');
    var code = el ? el.textContent.trim() : '';
    return /^\d{6}$/.test(code) ? code : '';
  }
  function inviteText(code) {
    var url = location.origin + '/?join=' + code;
    return '🇴🇲 تعال نلعب «أنا عُماني»! ادخل المسابقة من الرابط واطلب الانضمام للمجلس:\n' + url + '\nرمز الغرفة: ' + code;
  }
  function toastMsg(msg) {
    var t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(function () { t.classList.remove('show'); }, 2600);
  }
  function genericText() {
    return '🇴🇲 تعال نلعب «أنا عُماني»! مسابقات حية من ساحات الولايات ومجالس القرى:\n' + location.origin + '/';
  }
  var hwa = document.getElementById('homeWhatsappBtn');
  if (hwa) hwa.addEventListener('click', function () {
    var code = roomCode();
    window.open('https://wa.me/?text=' + encodeURIComponent(code ? inviteText(code) : genericText()), '_blank');
  });
  var hcp = document.getElementById('homeCopyInviteBtn');
  if (hcp) hcp.addEventListener('click', async function () {
    var code = roomCode();
    var text = code ? inviteText(code) : genericText();
    if (navigator.share) {
      try { await navigator.share({ title: 'أنا عُماني', text: text }); return; } catch (e) { if (e && e.name === 'AbortError') return; }
    }
    try { await navigator.clipboard.writeText(text); toastMsg('تم نسخ رابط اللعبة'); }
    catch (e) { toastMsg(location.origin + '/'); }
  });
  var wa = document.getElementById('whatsappInviteBtn');
  if (wa) wa.addEventListener('click', function () {
    var code = roomCode();
    if (!code) return toastMsg('أنشئ الغرفة أولًا');
    window.open('https://wa.me/?text=' + encodeURIComponent(inviteText(code)), '_blank');
  });
  var cp = document.getElementById('copyInviteBtn');
  if (cp) cp.addEventListener('click', async function () {
    var code = roomCode();
    if (!code) return toastMsg('أنشئ الغرفة أولًا');
    var text = inviteText(code);
    if (navigator.share) {
      try { await navigator.share({ title: 'أنا عُماني', text: text }); return; } catch (e) { if (e && e.name === 'AbortError') return; }
    }
    try { await navigator.clipboard.writeText(text); toastMsg('تم نسخ رابط الدعوة'); }
    catch (e) { toastMsg(location.origin + '/?join=' + code); }
  });
  // Deep link: /?join=123456 opens the join screen with the code filled in.
  var join = new URLSearchParams(location.search).get('join');
  if (join && /^\d{6}$/.test(join)) {
    var input = document.getElementById('joinCode');
    if (input) input.value = join;
    var btn = document.querySelector('[data-open="join"]');
    if (btn) setTimeout(function () { btn.click(); }, 350);
  }
})();
