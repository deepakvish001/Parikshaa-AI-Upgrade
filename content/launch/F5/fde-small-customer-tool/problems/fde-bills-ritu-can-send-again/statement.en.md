Each night the job cards of the workshops go to the billing system, and a few are refused. In the morning Ritu from the front office in Bhopal calls you, and you send them again by hand. She wants to do it herself, without a call.

**Write two routes in `server.js`.** `cards.js` keeps the cards, `billing.js` sends one card and knows the advice for each code.

**`GET /failed`**: a table with one row in its `tbody` for each card whose `state` is `failed`, in the order of `allCards()`. The cells: card, car, customer, the advice for its `reason`, its `tries`, and a button `Retry JC-104`. If there are none: no table, and the words `Nothing is waiting.`

**`POST /failed/:id/retry`** sends this one card.

- It went: `state` is `sent`, `reason` is `null`, `bill` is the number that billing gave.
- It was refused: it stays `failed`, with the new code as its `reason`.
- Either way `tries` grows by 1, and the answer is `303` to `/failed?last=JC-104`.
- **A card is never billed twice.** Two clicks at one moment send it once and count one try. A card that is `sent` already is not sent again. Both still answer `303`.
- No such card: `404`.

**With `?last=JC-104`** an element with `role="status"` says how that card stands now:

- `JC-104 has gone. The bill is B-104.`
- `JC-104 did not go.` and then the advice, for example `JC-107 did not go. The GST number is missing. Add it to the customer, then send again.`

An unknown `last` gives no message. `page.js` gives `page(title, body)` and `esc(text)`. The server listens on `process.env.PORT`; you may use `express`.
