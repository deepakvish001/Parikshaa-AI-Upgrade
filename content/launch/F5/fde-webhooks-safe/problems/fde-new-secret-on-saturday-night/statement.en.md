Change the secret that signs our payment messages, and let the old one work for 24 hours more. **Write the routes in `server.js`.**

A clerk who knew the secret has left. The treasurer enters a new one with us on Saturday, the payments collector "some time on Sunday". Last year our server took only the new one at once, and a day of payments was lost.

`secrets.js` has `readSecrets()` and `writeSecrets(value)`, which keep any JSON value in a file. At first it is `{"current": "kept-in-the-drawer", "old": null}`.

**`POST /office/secret`** `{"secret": "in-the-blue-almirah"}`:

- The new secret is current at once. The one before it becomes the old one for 24 hours; exactly 24 hours after the change it no longer works. An even older one ends at once.
- Answer `200` and `{"oldWorksUntil": "2026-12-27T15:00:00.000Z"}`.
- Not a text, or under 16 letters: `400` and `{"error": "Too short"}`.
- The same as the current one: `409` and `{"error": "Already in use"}`. Nothing changes.

**`POST /collector/events`**, signed with the current secret, or with the old one while it works: `200` and `{"received": true}`. Else `401` and `{"error": "Not accepted"}`. `isSigned(req, secret)` is ready.

**`GET /office/secret`**: `{"old": null}`, or

```json
{"old": {"worksUntil": "2026-12-27T15:00:00.000Z", "events": 3}}
```

`events` counts the messages taken with the old secret since the change. After the 24 hours `old` is `null`.

**`DELETE /office/secret/old`** ends the old one now: `204`, also if there is none.

No answer ever holds a secret. All of this survives a restart. The login for `/office` is not your work. `now()` gives milliseconds. For trying out: `POST /collector/sign`, and `POST /clock` with `{"hours": 5}`, which moves the clock on. The server listens on `process.env.PORT`.
