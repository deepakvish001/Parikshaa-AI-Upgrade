Keep every message of the testing lab exactly as it came, and only then read it. **Finish `server.js`.**

The lab says it cleared bag `9007199254740993`; our screen shows `9007199254740992`, which nobody has. The lab will only look into it if support shows them their own message, unchanged.

**`POST /lab/events`**: the `Content-Type` is `application/vnd.lab.event+json`, sometimes another. Take the body in any case.

| Body | Status | Answer |
|---|---|---|
| JSON | `200` | `{"kept": 1}`, the number of the message: 1, 2, 3… |
| not JSON: cut in the middle, or empty | `400` | `{"kept": 2, "error": "Not JSON"}`; it is kept and numbered too |

**`GET /support/messages`**: all messages, oldest first.

```json
[{"n": 1, "type": "bag.cleared", "bytes": 48}, {"n": 2, "type": null, "bytes": 21}]
```

- `type` is the event's `type`; `null` if there is none that is a text, or if the message is not JSON.
- `bytes` is the length of the body **in bytes**, as it came. A Hindi letter is more than one byte.

**`GET /support/messages/:n`**: the body byte for byte, with its spaces and line breaks, as `text/plain`. No such message: `404` and `{"error": "No such message"}`.

Memory is enough. No message is over 100 KB. The server listens on `process.env.PORT`.
