A man stands at the front office in Nashik and says "MH 15 AB 1203". Leena types it into the network's old program, finds nothing, and opens a second file for a car that has come here for years: one workshop writes `MH15AB1203`, another `mh-15-cd-1203`.

Every night the job cards of all workshops are synced to our tool. `cards.js` gives them. **Write the search page `GET /cards?q=…` in `server.js`.**

- The form stays on top: a field `Car number, phone or name` that keeps what was typed, and the button `Search`.
- **A card is found** if any part of its car number, phone or name fits. Capital and small letters are alike. In car numbers and phones, spaces and `-` do not count, neither on the card nor in what was typed.
- Under the form, an element with `role="status"` says one of these:

| | |
|---|---|
| Nothing typed, or only spaces and `-` | `Type a car number, a phone or a name.` No table |
| No card fits `q` | `No card for "KA 01". The last sync was at 28 Dec, 11:40 pm.` No table. The time is `syncedAt` |
| Up to 20 cards | `Found: 3.` |
| More | `Found: 37. The newest 20 are below.` |

- The table has one row in its `tbody` for each card, the newest `at` first, at most 20. The cells: car number, name, phone, work, and the day such as `2026-12-26`. Texts stand as they are on the card.

`page.js` gives the frame `page(title, body)` and `esc(text)`, which makes a text safe for a page. The server listens on `process.env.PORT`; you may use `express`.
