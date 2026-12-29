In Sunrise Enclave the tenant of B-204 paid his maintenance once, in December. Our books show it as paid in January and February too. Somebody had saved the collector's message of December and sends it to us again each month. It is a real message with a right signature. (Our list of seen ids is emptied at the end of each month, so that did not help.)

The collector now also says **when** it sends, and signs that too:

- `X-Pay-Time`: the time of sending, such as `2027-03-01T10:15:00+05:30`
- `X-Pay-Signature`: the HMAC SHA-256, in small hex letters, of `<X-Pay-Time>.<body>`: the header as it came, a dot, the body as it came. The secret is `process.env.PAY_SECRET`.

**Finish `POST /collector/events` in `server.js`.** It still checks the old way, without the time.

| | Status | Answer |
|---|---|---|
| a header is missing, or the signature is wrong | `401` | `{"error": "Not signed by the collector"}` |
| signed, but sent more than 5 minutes ago | `401` | `{"error": "Too far from now"}` |
| signed, but more than 5 minutes in the future | `401` | the same |
| signed, but `X-Pay-Time` is no time at all, such as `soon` | `401` | the same |
| else | `200` | `{"received": true}`, after `keep(event)` |

- Exactly 5 minutes is still good, one second more is not.
- `now()` from `clock.js` gives the time now, in milliseconds.
- If our server was down, the collector tries again for three days. Each try has a new time and a new signature; `paidAt` in the event stays as it was. Such a late payment is **good**.

For trying out, `POST /collector/sign` with `{"text": "…"}` gives the signature of a text. The server listens on `process.env.PORT`.
