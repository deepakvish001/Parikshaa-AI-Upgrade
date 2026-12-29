Answer the lab's event at once, then print a label for each bag, one after another. **Write `POST /lab/events` in `lab.js`.**

The testing lab waits one second for an answer. Last night our server waited for a printer without paper, so the lab sent the event again and again, and each bag got several labels.

```json
{"id": "ev-88", "bags": ["PN-501", "PN-502"]}
```

- Answer `202` and `{"queued": 2}`, the number of bags, **without waiting for the printer**, also when it has no paper.
- `bags` is missing or not a list: `400` and `{"error": "..."}`, in your own words. An empty list is fine: `{"queued": 0}`.

**Afterwards print each bag** with `await print(bag)` from `printer.js`:

- It can do **one label at a time**. A call while a label is printing or waits for paper rejects at once, and that label is never printed.
- Labels come out in the order of the events, inside an event in the order of `bags`. The next event may come while old labels still wait.
- `print` also rejects a bag number that it cannot put on a label, such as `"smudge"`. Leave that one out and write a line with `console.error`. Print all the others; the server goes on.

`printer.js` and `server.js` are ready. For trying out, `POST /printer/paper` puts paper in, and `GET /printer/labels?count=2` answers with the printed labels when there are two. Memory is enough. The server listens on `process.env.PORT`.
