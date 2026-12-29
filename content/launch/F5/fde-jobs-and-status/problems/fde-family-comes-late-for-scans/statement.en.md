**Write three routes in `server.js`** that give out finished scans for a fixed time, and say clearly when that time is over.

Kiran Colour Lab scans old negatives, and families fetch the pictures from our server. Somebody deleted old files by hand. Families who came late read "No such scan" and thought that their pictures were lost.

A scan is kept for `process.env.KEEP_DAYS` days of 24 hours, counted from the moment it was **finished**, not ordered. Then it is over: at the moment `keepUntil` itself, it already is.

**`GET /scans/:id`**

```json
{"id": 1, "state": "working"}
{"id": 1, "state": "done", "file": "/scans/1/file", "keepUntil": "2027-02-17T05:30:00.000Z"}
{"id": 1, "state": "expired", "keepUntil": "2027-02-17T05:30:00.000Z"}
```

**`GET /scans/:id/file`**

| | Status | Answer |
|---|---|---|
| done and still kept | `200` | the file, as text |
| still working | `409` | `{"error": "Not ready"}` |
| its time is over | `410` | `{"error": "Kept until 2027-02-17T05:30:00.000Z"}` |

It is `410` as soon as the time is over, whether the cleaner has run or not.

**`POST /night/clean`**, once a night, removes the files whose time is over. It answers with the ids removed now, smallest first: `{"removed": [1, 4]}`.

For an id that never was, the first two routes answer `404` and `{"error": "No such scan"}`. A scan that was ordered never gets this answer.

`scans.js` holds the orders and the files. `now()` in `clock.js` gives the time in milliseconds. The server listens on `process.env.PORT`.
