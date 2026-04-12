/**
 * Landing page — interações: menu mobile, acordeão de módulos e FAQ.
 */

(function () {
  'use strict';

  // --- Menu mobile (toggle + fechar ao clicar em link) ---
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', function () {
      const isOpen = mobileMenu.classList.toggle('hidden') === false;
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
    });

    mobileMenu.querySelectorAll('a[href^="#"]').forEach(function (link) {
      link.addEventListener('click', function () {
        mobileMenu.classList.add('hidden');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Abrir menu');
      });
    });
  }

  // --- Acordeão: módulos do curso (um painel aberto por vez) ---
  const accordion = document.getElementById('module-accordion');
  if (accordion) {
    const triggers = accordion.querySelectorAll('.accordion-trigger');
    const panels = accordion.querySelectorAll('[data-panel]');

    function setOpen(index) {
      triggers.forEach(function (btn, i) {
        const open = i === index;
        btn.setAttribute('aria-expanded', String(open));
        const icon = btn.querySelector('svg');
        if (icon) {
          // Aberto: seta para cima; fechado: seta para baixo
          icon.classList.toggle('rotate-180', open);
        }
        const panel = panels[i];
        if (panel) {
          panel.classList.toggle('hidden', !open);
        }
      });
    }

    triggers.forEach(function (btn, index) {
      btn.addEventListener('click', function () {
        const alreadyOpen = btn.getAttribute('aria-expanded') === 'true';
        if (alreadyOpen) return;
        setOpen(index);
      });
    });
  }

  // --- FAQ (cada item independente) ---
  const faqList = document.getElementById('faq-list');
  if (faqList) {
    faqList.querySelectorAll('.faq-trigger').forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        const expanded = trigger.getAttribute('aria-expanded') === 'true';
        const item = trigger.closest('div.rounded-xl');
        const answer = item && item.querySelector('.faq-answer');
        const icon = trigger.querySelector('svg');

        trigger.setAttribute('aria-expanded', String(!expanded));
        if (answer) {
          answer.classList.toggle('hidden', expanded);
        }
        if (icon) {
          icon.classList.toggle('rotate-180', !expanded);
        }
      });
    });
  }
})();
