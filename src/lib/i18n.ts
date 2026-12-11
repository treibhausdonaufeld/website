export type Lang = 'de' | 'en';

export interface NavItem {
  href: string;
  label: string;
  /** Nur im Handy-Menü zeigen (Desktop hat dort schon einen Knopf) */
  mobileOnly?: boolean;
}

export const nav: Record<Lang, NavItem[]> = {
  de: [
    { href: '/termine', label: 'Was ist los' },
    { href: '/raeume', label: 'Viertelräume' },
    /* Auf dem Handy ist das der einzige Weg zum Formular: der Buchen-Knopf
       im Kopf ist ab 1023 px ausgeblendet, hier ist er der Menüpunkt. */
    { href: '/buchen', label: 'Raum buchen', mobileOnly: true },
    { href: '/foodcoop', label: 'Foodcoop' },
    { href: '/ueber-uns', label: 'Über uns' },
    { href: '/kontakt', label: 'Kontakt' },
  ],
  en: [
    { href: '/en/', label: 'Home' },
    { href: '/en/rooms', label: 'Rooms' },
    { href: '/termine', label: 'Events (German)' },
    { href: '/en/contact', label: 'Contact' },
  ],
};

export const t = {
  de: {
    book: 'Raum buchen',
    bookHref: '/buchen',
    skip: 'Zum Inhalt springen',
    menu: 'Hauptmenü',
    menuButton: 'Menü',
    dark: 'Dunkel',
    light: 'Hell',
    org: 'Treibhaus – Verein für gemeinschaftliches Bauen und Wohnen',
    otherLang: { href: '/en/', label: 'English' },
  },
  en: {
    book: 'Book a room',
    bookHref: '/en/booking',
    skip: 'Skip to content',
    menu: 'Main menu',
    menuButton: 'Menu',
    dark: 'Dark',
    light: 'Light',
    org: 'Treibhaus – association for community building and living',
    otherLang: { href: '/', label: 'Deutsch' },
  },
};

export const MATRIX_ROOM = '#hallo:treibhausdonaufeld.at';
export const MATRIX_URL = 'https://matrix.to/#/%23hallo:treibhausdonaufeld.at';
