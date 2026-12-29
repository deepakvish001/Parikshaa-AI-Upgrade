Send an event to another system as a signed webhook, and try again when it fails. **Write `send(event, gate)` in `send.js`.**

This time **we** are the sender: our server tells the gate's system who has paid for parking. It restarts at odd hours, and then the guards turn away people who have paid.

`gate` is `{"url": "…", "secret": "…"}`. `server.js` calls `send` for `POST /events` and answers with what it returns.

**Each try** is a `POST` to `gate.url` with the event as JSON and three headers:

- `X-Event-Id`: the event's `id`
- `X-Time`: the time of **this** try, `now()`, in milliseconds. The gate refuses a try that is more than 500 ms old.
- `X-Signature`: the HMAC SHA-256, in small hex letters, of `<X-Time>.<body>` with `gate.secret`

| The gate's answer | We |
|---|---|
| `200` to `299` | are done: `{"state": "delivered", "tries": 1}` |
| `429`, `500` and above, no connection, or no answer within 300 ms | try again |
| any other status, such as `400`, `410` or `302` (do not follow it) | give up at once |

- Make at most 4 tries. Between them wait `1000`, `4000` and `16000` ms with `await pause(ms)` from `clock.js`, which takes no real time. Do not wait after the last.
- Giving up returns `{"state": "gave up", "tries": 4, "last": 503}`. `last` is the last status, or `"no answer"`. `send` never throws.

`gate.js` plays the gate. `POST /gate/plan` `{"answers": [503, "hang", "drop", 200]}` sets its next answers; after them it answers `200`. `GET /gate/seen` shows what it got, `GET /pauses` your waits. The server listens on `process.env.PORT`.
