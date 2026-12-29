Check the signature of each payment message, and take every message that is truly the collector's. **Mend `server.js`.**

The payments collector sends our server a message for each payment. A society's treasurer writes that seven flats paid on Monday, but the collector shows all seven as *refused by you, 401*. The others came through.

```json
{"id": "pay-501", "flat": "A-302", "amount": 1800}
```

The header `X-Pay-Signature` proves the sender: the HMAC SHA-256 of the body with the secret `process.env.PAY_SECRET`, in small hex letters. **The body counts byte for byte, exactly as it was sent.**

| `POST /collector/events` | Status | Answer |
|---|---|---|
| signature right | `200` | `{"received": true}`, after `keep(event, "collector")` |
| signature missing or wrong | `401` | `{"error": "Not signed by the collector"}` |
| signature right, but the body is not JSON, such as `ping` | `400` | `{"error": "Not JSON"}` |

- The signature is settled first: an unsigned `ping` is a `401`.
- One more space makes it another body. With the old signature it is a `401`.
- `POST /office/cash`, which takes cash as JSON, works today and must go on working.

For trying out, `POST /collector/sign` with `{"text": "…"}` (in `collector.js`) gives the signature of a text. The server listens on `process.env.PORT`.
