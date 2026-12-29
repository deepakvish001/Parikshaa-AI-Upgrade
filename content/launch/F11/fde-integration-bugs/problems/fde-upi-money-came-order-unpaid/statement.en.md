> **From: Nalini, accounts**
>
> Since Monday, whoever pays by UPI stays "unpaid" in our list. The money is in the bank! Buyers who pay by card are fine. I have marked 61 orders by hand.
>
> I wrote to the payment page. Their support: "On Monday our new UPI part went live. We sent you every payment five times, and your shop answered `401` each time. The secret has not changed, and the way of signing has not changed." They added what they send:
>
> `{"type": "paid", "order": 1, "amount": 499.00, "by": "upi"}`

**Find out why and repair it.** The rules of our shop:

- `POST /payments/events` takes the events of the payment page. The header `X-Page-Signature` is the HMAC SHA-256 of the body **exactly as it was sent**, with our secret, in small hex letters.
- It fits: `200` and `{"received": true}`; the order gets `paid` (the amount) and `by`.
- It does not fit, or is missing: `401` and `{"error": "Not signed by the payment page"}`, and nothing changes. The order is unknown: `404`.
- The page may write its JSON as it likes, with other signs, other fields and notes in Hindi.
- `POST /orders` `{"gift": "Silk stole", "price": 899}` answers `201` and the order, `GET /orders/3` shows it.

For trying out: `POST /page/send` with `{"text": "…"}` plays the page. It signs the text (with another `secret`, if you give one), sends it to our shop as it stands, and shows our answer. The server listens on `process.env.PORT`; package: `express`.
