> **From: Firdaus, owner of the gift shop**
>
> On Wednesday at nine in the evening you put in the new version. It took ten seconds, you said nobody would notice. Eleven people had the payment page open just then. Their money is in my account, and there is not one order of theirs. When they paid, the payment page heard "No such payment" from us.
>
> On Thursday morning the first order was number 501. But we have a 501, Mrs. Iyer's lamp! Now two boxes stand here with the same number.
>
> On all other days everything is fine.

**Find out why and repair it.** So the shop works:

- `POST /checkout` `{"gift", "to", "price"}` opens a payment: `201` and `{"session", "address"}`. Something is missing: `400`.
- When the buyer has paid, the payment page sends `POST /payments/events` `{"type": "paid", "session": "…"}`. We make the order and answer `200` and `{"received": true}`. The page may send the same event again, even days later: `200` too, and no second order.
- A session that we never opened: `404` and `{"error": "No such payment"}`.
- `GET /orders` lists the orders, oldest first: `{"no", "gift", "to", "price"}`. Numbers begin at 501 and go up by one. **No number is ever given twice**, not even that of a withdrawn order.
- `DELETE /orders/501` withdraws an order: `204`, unknown: `404`.

All of this must also hold across an update or a power cut, at any moment. `box.js` keeps a value in a file; the folder stays when the server is started anew. The server listens on `process.env.PORT`; package: `express`.
