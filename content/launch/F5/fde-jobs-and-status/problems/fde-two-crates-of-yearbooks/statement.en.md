Photographers send yearbooks to Kiran Colour Lab from an app on their phones. When the network drops, the app never sees our answer, so it sends the order again. Last week a school in Amravati got two crates of the same 300 yearbooks, and the photographer got two bills. **Finish `POST /yearbooks` in `server.js`** so that one order is one job, however often it comes.

```json
{"studio": "Tarang", "orderNo": "112", "copies": 300, "pages": 48}
```

`orderNo` is the photographer's own number. Two studios may both have an order 112. The fields are always there.

| The order | Answer |
|---|---|
| is new | `202`, `Location: /jobs/1`, `{"id": 1, "state": "working"}` |
| came before, with the same copies and pages | `200`, the same `Location`, the job as it is now. Nothing is printed |
| came before, but with other copies or pages | `409` and `{"error": "Order 112 came before with other details", "job": "/jobs/1"}`. Nothing is printed |
| came before, and its last job is `failed` | a new job, answered like a new order, whatever its copies and pages |

- The same order can come twice **at the same moment**: one job, one `202`.
- After a failed job and a new one, the new one is what counts.
- An answer never waits for the printing.

`GET /jobs/:id` is ready. `jobs.js` is the lab's book, and slow: `allJobs()` gives a promise of all jobs, oldest first, `addJob(order)` a promise of the new job; both take 30 ms. `startPrinting(job)` puts it on the machine and changes its `state` when it is over.

To try it out, `POST /machine/end` with `{"id": 1, "state": "done"}` (or `"failed"`) ends a print. The server listens on `process.env.PORT`.
