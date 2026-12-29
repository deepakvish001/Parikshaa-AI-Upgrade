Our server keeps the books of many housing societies, and all their payments come to one address. Each society has a secret of its own with the collector. Last week Nandanvan's books showed a payment of ₹90,000 that nobody had made. It was signed with the secret of **Palm Court**, but the event said `"society": "nandanvan"`.

Every message has two headers: `X-Pay-Society`, such as `palm-court`, and `X-Pay-Signature`, the HMAC SHA-256 of the raw body in small hex letters. The secrets are in `societies.json`.

**Mend `POST /collector/events` in `server.js`.**

| | Status | Answer |
|---|---|---|
| the signature does not fit the secret of the society in `X-Pay-Society` | `401` | `{"error": "Not accepted"}` |
| there is no such society, or one of the headers is missing | `401` | the same |
| the secret of that society is still `""`: its set-up is not finished | `401` | the same, however the message is signed |
| the signature fits, but `society` in the event names another one, or none | `403` | `{"error": "Another society's event"}` |
| all is right | `200` | `{"received": true}`, after `keep(society, event)` |

- With `401` and `403` nothing goes into any book.
- A stranger must not learn from our answers which societies are our customers. So the three `401` are alike, also for a name such as `constructor`.
- Flats and event ids may be the same in two societies.
- `GET /office/:society/payments` is ready.

For trying out, `POST /collector/sign` with `{"text": "…", "secret": "…"}` gives a signature. The server listens on `process.env.PORT`.
