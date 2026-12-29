The guards of Lotus Park have tablets at the gate that show which flat has paid for a parking pass. This time **we** are the sender: when a payment comes in, our server tells the gate's system. That system restarts at odd hours, and then the guards turn away people who have paid.

**Write `send(event, gate)` in `send.js`.** `gate` is `{"url": "…", "secret": "…"}`. `server.js` calls it for `POST /events` and answers with what it gives.

**Each try** is a `POST` to `gate.url` with the event as JSON and three headers:

- `X-Event-Id`: the event's `id`
- `X-Time`: the time of **this** try, `now()`, in milliseconds. The gate refuses a try that is more than 500 ms old.
- `X-Signature`: the HMAC SHA-256, in small hex letters, of `<X-Time>.<body>` with `gate.secret`

**What happens then:**

| The gate's answer | We |
|---|---|
| `200` to `299` | are done: `{"state": "delivered", "tries": 1}` |
| `429`, `500` and above, no connection, or no answer within 300 ms | try again |
| any other status, such as `400`, `410` or `302` (do not follow it) | give up at once |

- There are at most 4 tries. Between them wait `1000`, `4000` and `16000` ms with `await pause(ms)` from `clock.js`; it moves the clock on and takes no real time. After the last try there is no wait.
- Giving up gives `{"state": "gave up", "tries": 4, "last": 503}`. `last` is the last status, or `"no answer"`. `send` never throws.

`gate.js` plays the gate. `POST /gate/plan` `{"answers": [503, "hang", "drop", 200]}` says how it answers the next tries; after that it answers `200`. `GET /gate/seen` shows what it got, `GET /pauses` your waits. The server listens on `process.env.PORT`.
