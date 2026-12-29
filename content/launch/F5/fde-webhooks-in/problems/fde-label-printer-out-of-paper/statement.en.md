When the testing lab clears some bags, it sends an event and our server prints a label for each bag. The lab's system waits one second for an answer. Last night the printer had no paper: our server waited, the lab gave up and sent the event again and again, and in the morning 300 labels came out for 60 bags.

**Write `POST /lab/events` in `lab.js`.** `printer.js` and `server.js` are ready.

```json
{"id": "ev-88", "bags": ["PN-501", "PN-502"]}
```

- Answer `202` and `{"queued": 2}`, the number of bags, **without waiting for the printer**, also when it has no paper.
- `bags` is missing or not a list: `400` and `{"error": "..."}`, words your own. An empty list is fine: `{"queued": 0}`.

**Afterwards print each bag** with `await print(bag)` from `printer.js`:

- It can do **one label at a time**. If you call it while a label is printing, or while it waits for paper, it rejects at once and that label is never printed.
- Labels come out in the order of the events, inside an event in the order of `bags`. The next event may come while old labels still wait.
- `print` also rejects for a bag number that it cannot put on a label, such as `"smudge"`. Leave that one out and write a line with `console.error`. All other labels are printed, and the server goes on.

To see the result: `POST /printer/paper` puts paper in, and `GET /printer/labels?count=2` answers with the printed labels when there are two. Memory is enough. The server listens on `process.env.PORT`.
