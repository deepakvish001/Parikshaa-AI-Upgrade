Tulip Heights asks: "Who at your company can read who visits us?" The honest answer today is: all of our support staff, always, and nobody would know. The society will sign only if a look has **a reason, an end and a record**.

**Change `desk.js`.** Guards and admins work in their own society's register as before. `req.person.kind` is `guard`, `admin` or `support`; support staff have no society.

| Request | Who | Answer |
|---|---|---|
| `POST /look-ins` with `society`, `reason`, `minutes` | support | `201` and the look-in |
| `GET /look-ins` | admin | those into the admin's society, newest first |
| `POST /look-ins/:id/end` | an admin of that society, or the support person who opened it | `200` and the look-in, with `until` now; one that has ended stays as it is |

```json
{"id": 1, "society": "tulip", "by": "dev", "reason": "Ticket 218: slips jump from 40 to 42", "from": "2026-12-29T10:00:00.000Z", "until": "2026-12-29T10:30:00.000Z", "seen": []}
```

- `reason` has 10 letters or more, spaces at the ends not counted; `minutes` is a whole number from 1 to 60; the society exists. Otherwise `400`.
- Support staff read `/visits` and `/visits/:id` with the header `x-look-in: 1`, a look-in that **they themselves** opened. It is good before `until`; at `until` it is over. Without a good one: `403`.
- Reading only: `POST /visits` from support staff is `403`.
- Each reading goes into `seen` with its whole address, as `GET /visits/3`, also when no such visit is there (`404`). A refused one (`403`) does not.
- The first two addresses for others: `403`. `end` for others, or an unknown id: `404`.

All errors have an `error`. `now()` in `clock.js` gives the time. Memory is enough.
