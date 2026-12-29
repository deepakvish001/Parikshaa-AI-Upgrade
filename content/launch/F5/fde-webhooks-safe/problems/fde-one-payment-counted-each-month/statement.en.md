Take a payment message only if its signature is right and it was sent within 5 minutes of now. **Finish `POST /collector/events` in `server.js`**; it still checks without the time.

The tenant of B-204 paid once, in December, but our books show January and February as paid too. Somebody saved the payments collector's signed message and sends it again each month.

The collector now signs the time of sending too:

- `X-Pay-Time`: such as `2027-03-01T10:15:00+05:30`
- `X-Pay-Signature`: the HMAC SHA-256, in small hex letters, of `<X-Pay-Time>.<body>`: the header as it came, a dot, the body as it came. The secret is `process.env.PAY_SECRET`.

| | Status | Answer |
|---|---|---|
| a header is missing, or the signature is wrong | `401` | `{"error": "Not signed by the collector"}` |
| signed, but sent more than 5 minutes ago | `401` | `{"error": "Too far from now"}` |
| signed, but more than 5 minutes in the future | `401` | the same |
| signed, but `X-Pay-Time` is no time at all, such as `soon` | `401` | the same |
| else | `200` | `{"received": true}`, after `keep(event)` |

- Exactly 5 minutes is still good, one second more is not.
- `now()` from `clock.js` gives the time now, in milliseconds.
- If our server was down, the collector tries again for three days. Each try has a new time and signature; `paidAt` in the event stays. Such a late payment is **good**.

For trying out, `POST /collector/sign` with `{"text": "…"}` gives the signature of a text. The server listens on `process.env.PORT`.
