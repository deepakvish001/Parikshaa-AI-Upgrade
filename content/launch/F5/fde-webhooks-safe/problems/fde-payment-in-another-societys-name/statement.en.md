Check each payment message with the secret of the society that sent it, and refuse a message that names another one. **Mend `POST /collector/events` in `server.js`.**

Our server keeps the books of many housing societies, and all payments come to one address. Nandanvan's books showed ₹90,000 that nobody had paid. It was signed with the secret of **Palm Court**, but the event said `"society": "nandanvan"`.

Every message has two headers: `X-Pay-Society`, such as `palm-court`, and `X-Pay-Signature`, the HMAC SHA-256 of the raw body in small hex letters. The secrets are in `societies.json`.

| | Status | Answer |
|---|---|---|
| the signature does not fit the secret of the society in `X-Pay-Society` | `401` | `{"error": "Not accepted"}` |
| no such society, or a header is missing | `401` | the same |
| that society's secret is still `""` (set-up not finished) | `401` | the same, however the message is signed |
| the signature fits, but `society` in the event names another one, or none | `403` | `{"error": "Another society's event"}` |
| all is right | `200` | `{"received": true}`, after `keep(society, event)` |

- With `401` and `403` nothing goes into any book.
- The three `401` are alike, also for a name such as `constructor`: a stranger must not learn who our customers are.
- Two societies may have the same flats and event ids.

`GET /office/:society/payments` is ready. For trying out, `POST /collector/sign` with `{"text": "…", "secret": "…"}` gives a signature. The server listens on `process.env.PORT`.
