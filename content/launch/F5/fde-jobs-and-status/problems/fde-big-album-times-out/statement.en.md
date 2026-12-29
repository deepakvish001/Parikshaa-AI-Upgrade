Kiran Colour Lab in Nagpur prints wedding albums for photo studios. Small albums go through. For a big one the studio's screen turns for a while and then says `504 Gateway timeout`. The studio presses again, and the lab prints the album twice. Our server answers only when the last sheet has come out, and the gateway in front of it does not wait that long.

**Change `server.js`**: take the order, answer at once, and give the studio a place to ask.

**`POST /albums`** `{"album": "Joshi wedding", "photos": 1200}`

- `202`, the header `Location: /jobs/1`, and `{"id": 1, "state": "working"}`. Ids go 1, 2, 3…
- No `album`, or `photos` is not a whole number of 1 or more: `400` and `{"error": "..."}`, in your own words. No job is made and no id is used.

**`GET /jobs/:id`**

| The album | Answer |
|---|---|
| is being printed | `{"id": 1, "state": "working"}` |
| has come out | `{"id": 1, "state": "done", "sheets": 300}` |
| was stopped by the machine | `{"id": 1, "state": "failed", "error": "Paper jam in printer 2"}` |
| was never ordered | `404` and `{"error": "No such job"}` |

`printAlbum({ album, photos })` from `machine.js` gives a promise: of `{ sheets }` at the end, or it fails with an error whose `message` says why. After one failed album the server takes orders as before.

To try it out, `POST /machine/out` with `{"album": "Joshi wedding"}` lets that album come out; with `"jam": "Paper jam in printer 2"` too, it fails. The server listens on `process.env.PORT`.
