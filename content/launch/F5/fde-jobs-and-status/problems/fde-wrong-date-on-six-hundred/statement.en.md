At nine in the evening a wedding photographer rings Kiran Colour Lab: the 600 prints on the machine have the wrong date on them. "Stop it!" Nobody can. The machine runs till morning, and there is a quarrel about who pays. The lab wants a stop button, and a bill for exactly the prints that came out.

The queue is ready: one machine, one job after another, photo by photo. **Finish `server.js`**: write `POST /jobs/:id/cancel`, and change `work()` so that it obeys.

| The job is | What happens | Answer |
|---|---|---|
| `waiting` | it never starts | `200` and the job, `cancelled` |
| `working` | the print in the machine cannot be stopped: it still comes out and counts. No other follows | `202` and the job, `stopping` |
| `stopping` | nothing new | `202` and the job |
| `cancelled` | nothing new | `200` and the job |
| `done` | too late | `409` and `{"error": "Already printed"}` |
| unknown | | `404` and `{"error": "No such job"}` |

- When the last print of a `stopping` job is out, the job is `cancelled`.
- If that print was the last one of the whole order, nothing is left to cancel: the job is `done`.
- Then the machine takes the next waiting job.

The job is always shown as `GET /jobs/:id` shows it:

```json
{"id": 1, "state": "cancelled", "printed": 214, "total": 600}
```

To try it out, `POST /machine/print` with `{"count": 2}` lets two prints come out. The server listens on `process.env.PORT`.
