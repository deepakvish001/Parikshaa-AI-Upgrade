Add the bags of each lab event to its camp's total, and count every event only once. **Finish `POST /lab/events` in `server.js`.**

A camp gave 40 bags of blood, but our board shows 80. If the line breaks before our answer arrives, the testing lab sends the same event again.

```json
{"id": "ev-7001", "try": 1, "camp": "sangli", "bags": 12}
```

`book.js` is ready: `readBook()` and `writeBook(book)` keep `{"camps": {}, "seen": []}` in a file. `seen` is yours to use.

1. **A new `id`:** add its `bags` to the camp. Answer `200` and the camp's total: `{"camp": "sangli", "total": 12}`.
2. **An `id` that has counted already:** add nothing. Answer `200` in the same form, with the total as it is now. In a repeated event only `try` is different: it is higher.
3. Two boxes of 12 bags from one camp have two ids. Both count.
4. `id` or `camp` is not a text or is empty, or `bags` is not a whole number of 1 or more: `400` and `{"error": "..."}`, in your own words. Add nothing. The lab then sends the corrected event **with the same `id`**, and that one must count.
5. All of this still holds after a restart.

`GET /camps` is ready and gives the totals, such as `{"sangli": 12}`. The server listens on `process.env.PORT`.
