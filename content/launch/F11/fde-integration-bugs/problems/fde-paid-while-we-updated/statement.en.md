**Find out why an update loses paid orders and repeats an order number, and repair the server.**

A gift shop's new version went in within ten seconds. Eleven buyers had the payment page open; their money came, but the page heard "No such payment" from us and no order was made. The next order got number 501, which Mrs. Iyer's order already had. On other days everything is fine.

**How the shop should work**

1. `POST /checkout` `{"gift", "to", "price"}` opens a payment: `201` and `{"session", "address"}`. Something is missing: `400`.
2. When the buyer has paid, the payment page sends `POST /payments/events` `{"type": "paid", "session": "…"}`. We make the order and answer `200` and `{"received": true}`. The page may send the same event again, even days later: `200` too, and no second order.
3. A session that we never opened: `404` and `{"error": "No such payment"}`.
4. `GET /orders` lists the orders, oldest first: `{"no", "gift", "to", "price"}`. Numbers begin at 501 and go up by one. **No number is ever given twice**, not even that of a withdrawn order.
5. `DELETE /orders/501` withdraws an order: `204`. Unknown: `404`.

All of this must also hold across an update or a power cut, at any moment. `box.js` keeps a value in a file; the folder stays when the server starts anew. The server listens on `process.env.PORT`; package: `express`.
