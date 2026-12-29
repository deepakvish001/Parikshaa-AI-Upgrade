On Sunday the donor camp at Sangli gave 40 bags of blood; our board shows 80. The testing lab counts each box that comes in and sends us an event. If the line breaks before our answer reaches the lab, its system sends the same event once more.

```json
{"id": "ev-7001", "try": 1, "camp": "sangli", "bags": 12}
```

**Finish `POST /lab/events` in `server.js`** so that each event counts once. `book.js` is ready and keeps `{"camps": {}, "seen": []}` in a file: `readBook()` and `writeBook(book)`. `seen` is empty and yours to use.

- **A new `id`:** add its `bags` to the camp. Answer `200` and the camp's total: `{"camp": "sangli", "total": 12}`.
- **An `id` that has counted already:** add nothing. The answer has the same form: `200` with the total as it is now. Any other status is a failure for the lab.
- A repeated event has the same `id`, `camp` and `bags`; its `try` is higher.
- Two boxes of 12 bags from one camp are two events with two ids. Both count.
- `id` or `camp` is not a text or is empty, or `bags` is not a whole number of 1 or more: `400` and `{"error": "..."}`, words your own. Nothing is added. The lab then mends the event and sends it **with the same `id`**, and that one must count.
- After a restart of our server all of this still holds.

`GET /camps` gives the totals, such as `{"sangli": 12}`, and is ready. The server listens on `process.env.PORT`.
