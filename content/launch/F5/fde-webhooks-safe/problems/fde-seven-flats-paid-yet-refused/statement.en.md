Mr. Deshpande, treasurer of Sahyadri Heights, writes: "Seven flats paid their maintenance on Monday. The payments collector shows all seven as *refused by you, 401*. The other 60 came through."

The collector is a company that takes the residents' payments and sends our server a message for each one:

```json
{"id": "pay-501", "flat": "A-302", "amount": 1800}
```

The header `X-Pay-Signature` proves who sent it: the HMAC SHA-256 of the body with the secret `process.env.PAY_SECRET`, in small hex letters. **The body counts byte for byte, exactly as it was sent.**

**Mend `server.js`** so that every message of the collector is taken.

| `POST /collector/events` | Status | Answer |
|---|---|---|
| signature right | `200` | `{"received": true}`, and the payment is kept with `keep(event, "collector")` |
| signature missing or wrong | `401` | `{"error": "Not signed by the collector"}` |
| signature right, but the body is not JSON (their connection test sends the word `ping`) | `400` | `{"error": "Not JSON"}` |

- The signature is settled first: an unsigned `ping` is a `401`.
- A body that means the same but has one more space is another body. With the old signature it is a `401`.
- `POST /office/cash`, where Mr. Deshpande types in cash as JSON, works today and must go on working.

`collector.js` is there for trying out: `POST /collector/sign` with `{"text": "…"}` gives the signature that the collector would send for this text. The server listens on `process.env.PORT`.
