**Change `desk.js`** so that our support staff can read a society's register only through a look-in: an access with **a reason, an end and a record**.

Today all support staff can read who visits Tulip Heights, always, and nobody would know. The society will not sign like this.

Guards and admins work in their own society's register as before. `req.person.kind` is `guard`, `admin` or `support`; support staff have no society.

| Request | Who | Answer |
|---|---|---|
| `POST /look-ins` with `society`, `reason`, `minutes` | support | `201` and the look-in |
| `GET /look-ins` | admin | those into the admin's society, newest first |
| `POST /look-ins/:id/end` | an admin of that society, or who opened it | `200` and the look-in, with `until` now; one that has ended stays as it is |

```json
{"id": 1, "society": "tulip", "by": "dev", "reason": "Ticket 218: slips jump from 40 to 42", "from": "2026-12-29T10:00:00.000Z", "until": "2026-12-29T10:30:00.000Z", "seen": []}
```

1. `reason` has 10 letters or more, trimmed; `minutes` is a whole number from 1 to 60; the society exists. Else `400`.
2. Support staff read `/visits` and `/visits/:id` with the header `x-look-in: 1`, a look-in that **they themselves** opened. It is good before `until`, not at `until`. Without a good one: `403`.
3. Reading only: `POST /visits` from support staff is `403`.
4. Each reading goes into `seen` with its whole address, as `GET /visits/3`, also if there is no such visit (`404`), but not if refused (`403`).
5. The first two requests of the table for others: `403`. `end` for others, or an unknown id: `404`.

All errors have an `error`. `now()` in `clock.js` gives the time. Memory is enough.
