A school in Wardha ordered prints of its annual day from Kiran Colour Lab. The office rings every hour: "How far are you?" Then somebody at the lab leaves the machine and counts. Our job knows only `working` and `done`. The school wants a number on its screen, and at the end a list that says which tray each print lies in.

`POST /jobs` with `{"photos": ["IMG_1.jpg", "IMG_2.jpg", "IMG_3.jpg"]}` is ready. **Finish `server.js`**: `run(job)`, which prints the photos one after another, and two addresses.

**`GET /jobs/:id`**, while it works and when it is done:

```json
{"id": 1, "state": "working", "printed": 2, "total": 3, "percent": 66}
{"id": 1, "state": "done", "printed": 3, "total": 3, "percent": 100, "result": "/jobs/1/result"}
```

- A photo counts when it has **come out**, not when it goes in.
- `percent` is rounded down: nobody may read 100 and drive to us while a print is missing.
- `result` is there only when the job is done.

**`GET /jobs/:id/result`**

- Done: `200` and `{"prints": [{"photo": "IMG_1.jpg", "tray": "A1"}, …]}`, in the order in which the school sent them.
- Not done yet: `409` and `{"error": "Not ready"}`.

A photo that stands twice in the list is two prints. For an unknown job both addresses answer `404` and `{"error": "No such job"}`.

`print(photo)` from `machine.js` gives a promise of the tray, such as `"A1"`. To try it out, `POST /machine/print` with `{"count": 2}` lets two prints come out. The server listens on `process.env.PORT`.
