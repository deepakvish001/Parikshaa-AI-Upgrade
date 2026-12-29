"The lab says they told us about bag PN-61. Did it arrive?" The support desk of the blood banks asks this ten times a day, and each time a developer reads the log. Give support a list.

**Write both routes in `events.js`.** `handle.js` does the real work.

**`POST /lab/events`** `{"id": "ev-7", "type": "bag.cleared", "bag": "PN-61", "donor": {"name": "Asha", "phone": "98200 00000"}}`: note the event first, then `await handle(event)`.

| `handle` | Status | Answer | The row's `state` |
|---|---|---|---|
| still at work | | | `working` |
| resolves to `"done"` or `"ignored"` | `200` | `{"received": true}` | that word |
| rejects with an error | `500` | `{"error": "Try again later"}` | `failed` |

The lab sends a failed event again; that makes a new row. The reason of a failure is for support, never for the lab.

**`GET /support/events`**: newest first.

```json
{"events": [{"n": 7, "id": "ev-7", "type": "bag.cleared", "bag": "PN-61", "state": "failed", "error": "No fridge"}], "older": 7}
```

- `n` counts all events as they come in: 1, 2, 3… A row has these six fields and nothing of the donor. `bag` is `null` if the event has none; `error` is the error's `message`, else `null`.
- `?bag=PN-61` and `?state=failed` choose rows; both may be given.
- `?limit=` is 1 to 50, 20 if not given. `?before=7` gives only rows with `n` below 7.
- `older` is the last `n` of this page if more chosen rows follow, else `null`. Support puts it into `before` for the next page.
- A `state` that is none of the four, or a `limit` or `before` that is not such a whole number (`before` from 1): `400` and `{"error": "..."}`, words your own.

Memory is enough. The server listens on `process.env.PORT`.
