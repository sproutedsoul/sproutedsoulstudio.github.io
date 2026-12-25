/* WAP-9: accessible "More" disclosure for the header nav (preview staging). */
(function () {
  var btn = document.querySelector('.nav-more-btn');
  var menu = document.getElementById('nav-more-menu');
  if (!btn || !menu) return;
  var wrap = btn.closest('.nav-more') || btn.parentNode;

  function isOpen() { return btn.getAttribute('aria-expanded') === 'true'; }
  function open() { btn.setAttribute('aria-expanded', 'true'); menu.hidden = false; }
  function close(returnFocus) {
    if (!isOpen()) return;
    btn.setAttribute('aria-expanded', 'false');
    menu.hidden = true;
    if (returnFocus) btn.focus();
  }

  btn.addEventListener('click', function (e) {
    e.stopPropagation();
    if (isOpen()) close(false); else open();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && isOpen()) {
      e.preventDefault();
      close(true);
    }
  });

  document.addEventListener('click', function (e) {
    if (isOpen() && !wrap.contains(e.target)) close(false);
  });

  // Close when keyboard focus leaves the button + panel.
  document.addEventListener('focusin', function (e) {
    if (isOpen() && !wrap.contains(e.target)) close(false);
  });

  // Close after choosing an in-page anchor (e.g. Women's Wellness).
  menu.addEventListener('click', function (e) {
    var a = e.target.closest('a');
    if (a) close(false);
  });
})();
