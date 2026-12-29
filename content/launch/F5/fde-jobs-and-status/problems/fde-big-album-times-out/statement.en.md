**Change `server.js`** so that it takes an album order, answers at once, and lets the studio ask later how the job stands.

Kiran Colour Lab prints wedding albums for photo studios. Our server answers only when the last sheet is out. For a big album the gateway in front does not wait that long: the studio sees `504 Gateway timeout`, orders again, and the album is printed twice.

**`POST /albums`** `{"album": "Joshi wedding", "photos": 1200}`

- Good: `202`, the header `Location: /jobs/1`, and `{"id": 1, "state": "working"}`. Ids go 1, 2, 3…
- No `album`, or `photos` is not a whole number of 1 or more: `400` and `{"error": "..."}`, in your own words. No job is made and no id is used.

**`GET /jobs/:id`**

| The album | Answer |
|---|---|
| is being printed | `{"id": 1, "state": "working"}` |
| has come out | `{"id": 1, "state": "done", "sheets": 300}` |
| was stopped by the machine | `{"id": 1, "state": "failed", "error": "Paper jam in printer 2"}` |
| was never ordered | `404` and `{"error": "No such job"}` |

`printAlbum({ album, photos })` from `machine.js` gives a promise of `{ sheets }`. It can fail with an error whose `message` says why. After a failed album the server takes orders as before.

To try it out, `POST /machine/out` with `{"album": "Joshi wedding"}` lets that album come out; with `"jam": "Paper jam in printer 2"` too, it fails. The server listens on `process.env.PORT`.
