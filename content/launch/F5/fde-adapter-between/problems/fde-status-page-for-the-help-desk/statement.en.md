Report whether each of the two systems behind our adapter is up, late or down. **Mend `GET /health` and write `GET /alive` in `server.js`.**

One night the ticket counters stopped, and it took forty minutes to see that our own booking was down. The help desk wants a page that says **which side it is**.

`systems.js` exports `BOOKING_URL` and `BILLING_URL`. A system that is well answers `GET /ping` with `200` and `{"ready": true}`.

**`GET /health`**

```json
{"ok": false, "booking": "up", "billing": "late"}
```

| The system | Its word |
|---|---|
| answers `200` and `{"ready": true}` in time | `"up"` |
| has given no whole answer after `process.env.PING_MS` milliseconds | `"late"` |
| anything else: another status, a page that is not JSON, `"ready": false`, a broken line | `"down"` |

- `ok` is `true` only if both are up. Then the status is `200`, otherwise `503`.
- **Ask both at the same moment**, and ask anew for each request. `systems.js` logs how many are at work.
- Send these three fields only: no error texts, no addresses of the systems.

**`GET /alive`** is for the watchman program, which restarts our adapter when this does not answer `200`. Answer `{"alive": true}` and ask neither system: a restart would not mend them.

The server listens on `process.env.PORT`; you may use `express`.
