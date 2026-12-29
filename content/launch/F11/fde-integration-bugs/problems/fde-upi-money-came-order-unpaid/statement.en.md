**Find out why orders paid by UPI stay "unpaid", and repair the server.**

It began on Monday, when the payment page's new UPI part went live. The money is in the bank, and card payments are fine. The page says that our shop answers `401` each time, and that neither the secret nor the way of signing has changed. It sends:

`{"type": "paid", "order": 1, "amount": 499.00, "by": "upi"}`

**The rules of our shop**

1. `POST /payments/events` takes the events of the payment page. The header `X-Page-Signature` is the HMAC SHA-256 of the body **exactly as it was sent**, with our secret, in small hex letters.
2. It fits: `200` and `{"received": true}`; the order gets `paid` (the amount) and `by`.
3. It does not fit, or is missing: `401` and `{"error": "Not signed by the payment page"}`, and nothing changes. The order is unknown: `404`.
4. The page may write its JSON as it likes, with other signs, other fields and notes in Hindi.
5. `POST /orders` `{"gift": "Silk stole", "price": 899}` answers `201` and the order, `GET /orders/3` shows it.

For trying out, `POST /page/send` with `{"text": "…"}` plays the page. It signs the text (with another `secret`, if you give one), sends it to our shop as it stands, and shows our answer. The server listens on `process.env.PORT`; package: `express`.
