Kiran Colour Lab has 3 printers. Our server sends every photo of an order to them at once; on Sunday, with a wedding of 2,000 photos, the printers choked and everything stopped. A technician then let one order print after the other. Now a man who wants 4 passport photos waits two hours behind the wedding. **Write the part of `server.js` that decides what is printed next.**

- Over **all** jobs together, at most `process.env.PRINTERS` photos are at the printers at any moment. As long as photos are left, no printer stands idle.
- When a printer is free, the next photo comes from the job with the **fewest photos at the printers** just now; if equal, from the older job. Within a job the photos go in the order sent. A job with nothing left to send is passed over.
- `print(photo)` from `printers.js` gives a promise. It can fail (a paper jam): the photo counts as `failed`, is not tried again, and its printer is free.

**`GET /jobs/:id`** (`404` for an unknown one):

```json
{"id": 1, "state": "working", "printed": 5, "failed": 1, "total": 2000}
```

`state` is `waiting` until its first photo goes to a printer, then `working`, and `done` when every photo has come out or failed.

**`POST /jobs`** `{"photos": ["a.jpg", "b.jpg"]}` (never empty) answers `202`, `Location: /jobs/1` and the job. If `process.env.MOST_JOBS` jobs are not `done` yet, it answers `503`, the header `Retry-After: 60` and `{"error": "The lab is full"}`; no job is made and no id used.

To try it out: `GET /printers` shows which photos are at the printers, `POST /printers/out` with `{"photo": "a.jpg"}` ends one, with `"jam": true` it fails. The server listens on `process.env.PORT`.
