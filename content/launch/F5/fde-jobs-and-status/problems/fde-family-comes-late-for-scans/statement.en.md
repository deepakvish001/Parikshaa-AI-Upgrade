Kiran Colour Lab scans old negatives, and the family fetches the pictures from our server. The disk was full last month, so somebody deleted old files by hand. Families who came late then read "No such scan" and rang, frightened: "Have you lost my parents' wedding?"

From now on a scan is kept for `process.env.KEEP_DAYS` days of 24 hours, counted from the moment it was **finished** (an order can wait for days before that). At the end of that time it is gone, to the second. **Write the three routes in `server.js`.**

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

It is `410` as soon as the time is over, whether the cleaner has been there or not.

**`POST /night/clean`** runs once a night. It removes the files whose time is over, and answers with the ids of those it removed now, smallest first: `{"removed": [1, 4]}`.

For an id that never was, the first two answer `404` and `{"error": "No such scan"}`. Nobody who ordered may ever get this answer.

`scans.js` holds the orders and the files, `clock.js` gives the time: `now()`, in milliseconds. The server listens on `process.env.PORT`.
