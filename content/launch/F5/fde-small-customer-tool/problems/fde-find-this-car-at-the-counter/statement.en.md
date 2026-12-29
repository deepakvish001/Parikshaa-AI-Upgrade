**Write the search page `GET /cards?q=…` in `server.js`**, which finds job cards by car number, phone or name.

Workshops write car numbers in many ways, such as `MH15AB1203` or `mh-15-cd-1203`. For "MH 15 AB 1203" the old program finds nothing, and Leena at the front office opens a second file for a known car.

`cards.js` gives the job cards of all workshops, synced every night.

- On top always a form: a field `Car number, phone or name` that keeps what was typed, and a button `Search`.
- **A card is found** if any part of its car number, phone or name fits. Upper and lower case are alike. In car numbers and phones, spaces and `-` do not count, on the card or as typed.
- Under the form, an element with `role="status"` says one of these:

| | |
|---|---|
| Nothing typed, or only spaces and `-` | `Type a car number, a phone or a name.` No table |
| No card fits `q` | `No card for "KA 01". The last sync was at 28 Dec, 11:40 pm.` No table. The time is `syncedAt` |
| Up to 20 cards | `Found: 3.` |
| More | `Found: 37. The newest 20 are below.` |

- The table has one `tbody` row for each card, newest `at` first, at most 20. Cells: car number, name, phone, work, and the day such as `2026-12-26`. Show texts as they are on the card.

`page.js` gives `page(title, body)`, the frame, and `esc(text)`, which makes a text safe for a page. The server listens on `process.env.PORT`; you may use `express`.
