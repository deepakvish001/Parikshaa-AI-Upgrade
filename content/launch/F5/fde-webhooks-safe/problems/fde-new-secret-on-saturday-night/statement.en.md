The clerk of Orchid Towers left, and he knew the secret with which the payments collector signs its messages. On Saturday night the treasurer will enter a new one in our app. The collector's people will enter it on their side "some time on Sunday". Last year this cost a day of payments: our server took only the new secret at once. This time **both must work for a while**.

`secrets.js` has `readSecrets()` and `writeSecrets(value)`; they keep any JSON value in a file. At first it holds `{"current": "kept-in-the-drawer", "old": null}`. **Write the routes in `server.js`.** The office's login stands in front of `/office` and is not your work.

**`POST /office/secret`** `{"secret": "in-the-blue-almirah"}`:

- The new secret is current at once. The one before it becomes the old one and works for 24 hours more. An even older one ends at once.
- `200` and `{"oldWorksUntil": "2026-12-27T15:00:00.000Z"}`.
- Not a text, or under 16 letters: `400` and `{"error": "Too short"}`.
- The same as the current one (the treasurer pressed twice): `409` and `{"error": "Already in use"}`. Nothing changes.

**`POST /collector/events`**: signed with the current secret, or with the old one while it works: `200` and `{"received": true}`. Else `401` and `{"error": "Not accepted"}`. `isSigned(req, secret)` is ready.

**`GET /office/secret`** says whether the collector has changed yet: `{"old": null}`, or

```json
{"old": {"worksUntil": "2026-12-27T15:00:00.000Z", "events": 3}}
```

`events` counts the messages taken with the old secret since the change. Once the 24 hours are over, `old` is `null`.

**`DELETE /office/secret/old`** ends the old one now: `204`, also if there is none.

No answer ever holds a secret. After a restart all of this still holds. `now()` gives milliseconds. For trying out there are `POST /collector/sign` and `POST /clock` with `{"hours": 5}`, which moves the clock on. The server listens on `process.env.PORT`.
