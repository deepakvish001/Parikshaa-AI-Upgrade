**Write the part of `server.js` that decides which photo is printed next**, so that a small order need not wait behind a big one.

Kiran Colour Lab has 3 printers. A wedding of 2,000 photos, sent all at once, choked them. Then orders went one by one, and a man with 4 passport photos waited two hours.

1. Over **all** jobs together, at most `process.env.PRINTERS` photos are at the printers at any moment. While photos are left, no printer stands idle.
2. When a printer is free, the next photo comes from the job with the **fewest photos at the printers** just now. If equal, from the older job.
3. Within a job, photos go in the order sent. Pass over a job with nothing left to send.
4. `print(photo)` from `printers.js` gives a promise. If it fails, the photo counts as `failed`, is not tried again, and its printer is free.

**`GET /jobs/:id`** (`404` for an unknown one):

```json
{"id": 1, "state": "working", "printed": 5, "failed": 1, "total": 2000}
```

`state` is `waiting` until the first photo goes to a printer, then `working`, and `done` when every photo has come out or failed.

**`POST /jobs`** `{"photos": ["a.jpg", "b.jpg"]}` (never empty) answers `202`, `Location: /jobs/1` and the job. If `process.env.MOST_JOBS` jobs are not `done` yet: `503`, the header `Retry-After: 60` and `{"error": "The lab is full"}`; no job is made and no id used.

To try it out: `GET /printers` shows the photos at the printers. `POST /printers/out` with `{"photo": "a.jpg"}` ends one; with `"jam": true` it fails. The server listens on `process.env.PORT`.
