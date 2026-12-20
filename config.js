// ─────────────────────────────────────────────────────────
// Tenant settings for the booking site. A new client only edits this file
// (and swaps logo.png / favicon.png). Prices, hours, courts and GCash details
// come from the Settings sheet in the client's Google Sheet, not from here.
// ─────────────────────────────────────────────────────────
window.TENANT = {
  name:    'Speed Up Pickleball Court',
  phone:   '09288287172',
  address: 'NS Road, Mandaue, Cebu',
  mapsUrl: 'https://maps.google.com/maps?cid=3557215371473907598',   // the Google Maps listing
  mapLat:  10.37590949704417,
  mapLng:  123.92702955889558,
  // Social links shown in Court Info (add more lines like this; they appear as buttons)
  socials: [
    { name: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61595399939902' }
  ],
  // Paste the client's Apps Script web app URL (ends in /exec)
  // Pop-up shown the first time someone opens the site (and from the "Good to know" link).
  // Change version to '2' to show it again to everyone. Delete this whole block for no pop-up.
  welcomeNotice: {
    version:  '1',
    title:    'Before you book',
    subtitle: 'A few quick things so your game goes smoothly',
    button:   'I understand',
    requireAgree: true,   // customers must tick "I have read the cancellation policy" before booking
    items: [
      { icon: '\uD83C\uDFCD\uFE0F', title: 'Come by motorcycle',
        text: 'The road to the court is small, so we highly advise coming by motorcycle. Car parking is very limited and cannot be guaranteed.' },
      { icon: '\uD83D\uDCB3', title: 'Pay first to confirm your slot',
        text: 'Your slot is only confirmed once you have paid. Unpaid bookings are released automatically so other players can book.' },
      { icon: '\uD83C\uDF27\uFE0F', title: 'Rain? We\u2019ve got you',
        text: 'If rain makes the court unplayable, you can move your booking to another open slot for free, or get a refund for the hours you could not play. We will message you the same day.' },
      { icon: '\uD83D\uDCC5', title: 'Cancellation policy',
        lines: [
          'Cancel 48+ hours before your slot: full refund',
          'Cancel 24\u201348 hours before: 50% refund',
          'Cancel within 24 hours or no-show: no refund'
        ],
        note: 'Can\u2019t make it? You can transfer your booking to a friend at any time. Just let us know their name. If Speed Up cancels your session for any reason, you\u2019ll get a full refund.' }
    ]
  },
  gasUrl:  'https://script.google.com/macros/s/AKfycbzPRPNLzm3WSnuhLB59tMnw1nwIAMthyPkFnli8hm69O0HTwXQR-FzShkHJB3U-LtaKLA/exec'
};
