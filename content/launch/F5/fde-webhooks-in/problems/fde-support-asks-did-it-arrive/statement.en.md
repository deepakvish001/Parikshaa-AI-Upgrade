Log every lab event that arrives, and let support search the log page by page. **Write both routes in `events.js`.**

Support asks ten times a day whether the lab's news of a bag arrived, and each time a developer reads the log.

**`POST /lab/events`** `{"id": "ev-7", "type": "bag.cleared", "bag": "PN-61", "donor": {"name": "Asha", "phone": "98200 00000"}}`: note the event first, then `await handle(event)` from `handle.js`.

| `handle` | Status | Answer | The row's `state` |
|---|---|---|---|
| still at work | | | `working` |
| resolves to `"done"` or `"ignored"` | `200` | `{"received": true}` | that word |
| rejects with an error | `500` | `{"error": "Try again later"}` | `failed` |

The lab sends a failed event again; that makes a new row. Never tell the lab the reason of a failure.

**`GET /support/events`**: newest first.

```json
{"events": [{"n": 7, "id": "ev-7", "type": "bag.cleared", "bag": "PN-61", "state": "failed", "error": "No fridge"}], "older": 7}
```

- `n` counts all events as they come: 1, 2, 3…
- A row has these six fields, nothing of the donor. `bag` is `null` if there is none; `error` is the error's `message`, else `null`.
- `?bag=PN-61` and `?state=failed` choose rows, alone or together.
- `?limit=` is 1 to 50, by default 20. `?before=7` gives only rows with `n` below 7.
- `older` is the last `n` of this page if more chosen rows follow, else `null`. It is the `before` of the next page.
- A `state` that is none of the four, or a `limit` or `before` that is not such a whole number (`before` from 1): `400` and `{"error": "..."}`, in your own words.

Memory is enough. The server listens on `process.env.PORT`.
