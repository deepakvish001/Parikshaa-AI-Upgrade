A visa agent sends Kiran Colour Lab 240 passport photos every evening. Yesterday the paper jammed at three of them. The whole job stopped, and the only button was "print all again": 237 good prints went into the bin. **Change `run(job)` and write `POST /jobs/:id/retry` in `server.js`**, so that one bad print stops nobody and only what failed is printed again.

`print(photo)` from `machine.js` gives a promise. It fails with an error that has a `message` and `passing`:

- `passing` is `true` (a paper jam): it can work next time.
- `passing` is `false` (a damaged file): it will never work.

Photos are printed one after another, in the order sent. When all have been tried, the job is `done` if every photo came out, else `partly`. **`GET /jobs/:id`**:

```json
{"id": 1, "state": "partly", "printed": 238, "total": 240, "failed": [{"photo": "P7.jpg", "error": "Paper jam", "tries": 1}, {"photo": "P90.jpg", "error": "File is damaged", "tries": 1}]}
```

`failed` holds the photos whose last try failed, in the order sent. A photo leaves it when it has come out, and a try counts when it is over.

**`POST /jobs/:id/retry`** prints again, within the same job, the photos of `failed` whose fault was passing and which had fewer than 3 tries in all.

| | Status | Answer |
|---|---|---|
| there are such photos | `202` | the job, `working` again |
| the job is still working | `409` | `{"error": "Still printing"}` |
| there are none | `409` | `{"error": "Nothing to print again"}` |
| unknown job | `404` | `{"error": "No such job"}` |

To try it out, `POST /machine/print` with `{"count": 3, "jam": ["P2.jpg"], "damaged": ["P3.jpg"]}` ends three prints, and those two fail. The server listens on `process.env.PORT`.
