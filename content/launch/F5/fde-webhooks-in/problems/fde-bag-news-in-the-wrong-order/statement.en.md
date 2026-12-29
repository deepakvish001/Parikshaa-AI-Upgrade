At Miraj the screen said "tested" for a bag that the lab had rejected an hour before. Both events had reached us, but the older one came last: when a delivery fails, the lab's system sends it again later, after newer ones.

The lab numbers the events of each bag 1, 2, 3… in `seq`. An event holds only the fields that changed:

```json
{"bag": "MJ-118", "seq": 3, "changes": {"status": "rejected"}}
```

**Finish `server.js`** so that the answer is right in whatever order the events come.

**`POST /lab/events`**: `200` and `{"received": true}`.

- The same `bag` and `seq` once more: also `200`, and nothing changes. The first one stays.
- `bag` is not a text or is empty, `seq` is not a whole number from 1 to 999, or `changes` is not an object: `400` and `{"error": "..."}`, words your own. Nothing changes.

**`GET /bags/:bag`**: what we know now. After `seq` 3 above and then `seq` 1 with `{"status": "collected", "group": "O+"}`:

```json
{"bag": "MJ-118", "seq": 3, "missing": [2], "fields": {"status": "rejected", "group": "O+"}}
```

- `fields`: each field has the value from the event with the **highest `seq` that changed this field**. `null` is a value like any other: `{"fridge": null}` says that the bag is in no fridge now.
- `seq`: the highest number so far. `missing`: the numbers below it that have not come, smallest first; support asks the lab for them.
- A bag we have heard nothing of: `404` and `{"error": "No such bag"}`.

Memory is enough. The server listens on `process.env.PORT`.
