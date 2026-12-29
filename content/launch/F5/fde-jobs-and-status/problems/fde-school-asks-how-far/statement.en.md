**Finish `server.js`**: write `run(job)`, which prints the photos of a job one after another, and two routes that show its progress and its result.

A school ordered prints of its annual day from Kiran Colour Lab and rings every hour to ask how far they are. Our job knows only `working` and `done`. The school wants a number on its screen, and at the end a list of the tray of each print.

`POST /jobs` with `{"photos": ["IMG_1.jpg", "IMG_2.jpg", "IMG_3.jpg"]}` is ready.

**`GET /jobs/:id`**, while it works and when it is done:

```json
{"id": 1, "state": "working", "printed": 2, "total": 3, "percent": 66}
{"id": 1, "state": "done", "printed": 3, "total": 3, "percent": 100, "result": "/jobs/1/result"}
```

- A photo counts when it has **come out**, not when it goes in.
- `percent` is rounded down: it is never 100 while a print is missing.
- `result` is there only when the job is done.

**`GET /jobs/:id/result`**

- Done: `200` and `{"prints": [{"photo": "IMG_1.jpg", "tray": "A1"}, …]}`, in the order in which the school sent them.
- Not done yet: `409` and `{"error": "Not ready"}`.

A photo that stands twice in the list is two prints. For an unknown job both routes answer `404` and `{"error": "No such job"}`.

`print(photo)` from `machine.js` gives a promise of the tray, such as `"A1"`. To try it out, `POST /machine/print` with `{"count": 2}` lets two prints come out. The server listens on `process.env.PORT`.
