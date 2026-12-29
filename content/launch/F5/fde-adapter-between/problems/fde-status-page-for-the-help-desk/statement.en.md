On a Saturday night the counters in Bhopal stopped. The help desk phoned us, we phoned the food court, they phoned us back. After forty minutes it turned out that our own booking system had been down. Firoz from the help desk asks for a page that says **which side it is**.

Our adapter stands between two systems. `systems.js` exports `BOOKING_URL` and `BILLING_URL`; a system that is well answers `GET /ping` with `200` and `{"ready": true}`. **Mend `GET /health` and write `GET /alive` in `server.js`.**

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
- **Ask both at the same moment**, and ask anew for each request. `systems.js` writes in the log how many are at work.
- The three fields and nothing more: error texts and addresses of the systems stay inside.

**`GET /alive`** is for the machine's watchman, who restarts our adapter as soon as this does not answer `200`. Answer `{"alive": true}`, and ask neither system: a restart of ours would not mend them.

The server listens on `process.env.PORT`; you may use `express`.
