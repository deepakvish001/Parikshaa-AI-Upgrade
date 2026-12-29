**Write two routes in `server.js`**: a page that lists the failed job cards, and a button that sends one of them again.

Each night workshops' job cards go to the billing system, and a few are refused. Ritu from the front office wants to send them again herself, without calling you.

`cards.js` keeps the cards. `billing.js` sends one and has the advice for each code.

**`GET /failed`**: a table, one `tbody` row for each card whose `state` is `failed`, in the order of `allCards()`. Cells: card, car, customer, the advice for its `reason`, its `tries`, and a button `Retry JC-104`. None: no table, and `Nothing is waiting.`

**`POST /failed/:id/retry`** sends this one card.

- It went: `state` is `sent`, `reason` is `null`, `bill` is the number from billing.
- Refused: it stays `failed`, with the new code as `reason`.
- Either way `tries` grows by 1, and the answer is `303` to `/failed?last=JC-104`.
- **A card is never billed twice.** Two clicks at one moment send it once and count one try. A `sent` card is not sent again. All still answer `303`.
- No such card: `404`.

**With `?last=JC-104`** an element with `role="status"` says how that card is now:

- `JC-104 has gone. The bill is B-104.`
- `JC-104 did not go.` and then the advice, for example `JC-107 did not go. The GST number is missing. Add it to the customer, then send again.`

An unknown `last` gives no message. `page.js` gives `page(title, body)` and `esc(text)`. The server listens on `process.env.PORT`; you may use `express`.
