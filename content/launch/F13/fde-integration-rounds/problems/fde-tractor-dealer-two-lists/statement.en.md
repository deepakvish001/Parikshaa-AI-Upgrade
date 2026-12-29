Build a server that keeps two customer lists alike, by the customer's rules, and shows a person the changes it may not decide. You have 60 minutes.

A tractor dealer's showroom and workshop each keep a list of the same farmers. They once tried "the newer list wins", and it put back old phone numbers.

`systems.js` gives `showroom` and `workshop`. Both have `await list()` (all records), `await change(id, fields)` and `await add(fields)`, which gives the new id. The last two **throw** if the system refuses. A record is `{id, name, phone, village}`; nobody is ever deleted.

`memory.js` keeps one JSON value on the disk: `load()` and `save(value)`. It starts with

```json
{"pairs": [{"showroom": "s-1", "workshop": "w-7", "base": {"name": "…", "phone": "…", "village": "…"}}], "conflicts": []}
```

Two records in a pair are the same farmer. `base` holds the fields as they were when both sides last agreed. You may put more into it.

**`POST /sync`** compares the lists field by field:

| Since `base` | What to do |
|---|---|
| Only one side has changed the field | Write it to the other side |
| Both have changed it, to the same value | Nothing to write, they agree |
| Both, to different values: `phone` | The **workshop's** goes to the showroom |
| Both, to different values: `village` | The **showroom's** goes to the workshop |
| Both, to different values: `name` | A **conflict**: change neither, a person decides |

1. Send only fields that have to change, all fields of one record in one call.
2. A record without a pair: if a record without a pair on the other side has the same `phone`, they become a pair. They have no `base`, so every field that differs counts as changed by both. Otherwise add it to the other side.
3. If a system refuses one write, the others go on, and the next sync tries that one again.
4. The answer is `{"added": 0, "changed": 2, "conflicts": 1, "failed": 0}`: calls of `add` and of `change` that worked, conflicts that are open now, calls that were refused.
5. A second sync right after a good one writes nothing. Two syncs at the same moment, or a restart in between, add nobody twice.

**`GET /conflicts`** gives those of the last sync that are still open, in the order of the pairs: `[{"id": "s-1", "field": "name", "showroom": "Gurnam Singh", "workshop": "Gurnam S. Virk"}]`; `id` is the showroom's.

**`POST /conflicts/:id`** `{"take": "workshop"}` or `{"take": "showroom"}` writes the name of that side to the other one: `200` `{"name": "Gurnam S. Virk"}`, and the conflict is gone. `404` if there is none, `400` for another `take`, `502` if the system refuses; then it stays open.

For trying out, `GET /desk/showroom`, `PATCH /desk/showroom/s-1` and `POST /desk/showroom` play a salesperson; the same for `workshop`. Errors have the form `{"error": "…"}`, in your words. The server listens on `process.env.PORT`; you may use `express` and `zod`.
