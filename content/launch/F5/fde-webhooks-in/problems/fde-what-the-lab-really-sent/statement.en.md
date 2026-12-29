The testing lab swears that it cleared bag `9007199254740993`. Our support screen shows `9007199254740992`, a bag that nobody has. The lab's team will look into it only if we show them their message exactly as it came to us.

**Finish `server.js`** so that support can always see what was really sent. Keep each message first, then read it.

**`POST /lab/events`**: the lab's `Content-Type` is `application/vnd.lab.event+json`, sometimes another one. Take the body whatever it is called.

| Body | Status | Answer |
|---|---|---|
| JSON | `200` | `{"kept": 1}`, the number of the message: 1, 2, 3… |
| not JSON: cut in the middle, or empty | `400` | `{"kept": 2, "error": "Not JSON"}` |

Also a message that is not JSON is kept and gets its number.

**`GET /support/messages`**: all messages, oldest first.

```json
[{"n": 1, "type": "bag.cleared", "bytes": 48}, {"n": 2, "type": null, "bytes": 21}]
```

- `type` is the event's `type`; `null` if there is none that is a text, or if the message is not JSON.
- `bytes` is the length of the body **in bytes**, as it came. A Hindi letter is more than one byte.

**`GET /support/messages/:n`**: the body as it came, byte for byte, with its spaces and line breaks, as `text/plain`. No such message: `404` and `{"error": "No such message"}`.

Memory is enough. No message is over 100 KB. The server listens on `process.env.PORT`.
