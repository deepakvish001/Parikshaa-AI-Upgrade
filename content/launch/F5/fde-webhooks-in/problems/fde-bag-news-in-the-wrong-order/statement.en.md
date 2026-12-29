Build the latest state of each blood bag from the testing lab's events, in whatever order they come. **Finish `server.js`.**

After a failed delivery the lab sends an event again, behind newer ones. So our screen showed "tested" for a bag that was already rejected.

The lab numbers the events of each bag 1, 2, 3… in `seq`. An event holds only the fields that changed:

```json
{"bag": "MJ-118", "seq": 3, "changes": {"status": "rejected"}}
```

**`POST /lab/events`** answers `200` and `{"received": true}`.

- The same `bag` and `seq` again: also `200`. The first one stays.
- `bag` is not a text or is empty, `seq` is not a whole number from 1 to 999, or `changes` is not an object: `400` and `{"error": "..."}`, in your own words. Nothing changes.

**`GET /bags/:bag`** returns what we know now. After `seq` 3 above and then `seq` 1 with `{"status": "collected", "group": "O+"}`:

```json
{"bag": "MJ-118", "seq": 3, "missing": [2], "fields": {"status": "rejected", "group": "O+"}}
```

- `fields`: each field has the value from the event with the **highest `seq` that changed this field**. `null` is a value too: `{"fridge": null}` means the bag is in no fridge now.
- `seq`: the highest number so far.
- `missing`: the numbers below it that have not come, smallest first.
- A bag with no events: `404` and `{"error": "No such bag"}`.

Memory is enough. The server listens on `process.env.PORT`.
