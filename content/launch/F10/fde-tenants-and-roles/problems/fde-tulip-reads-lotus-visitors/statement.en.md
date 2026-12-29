Our gate book was written for one housing society, Tulip Heights. Since Monday one install serves three, and all their visits stand in one table. Yesterday Tulip's secretary searched for "Pawar" and read who had come to Lotus Park.

**Repair the four routes in `visits.js`, so that each society works as if it were alone.** `req.person.society` is the society of the guard who asks.

| Request | Answer |
|---|---|
| `GET /visits` | `200`, the society's visits, newest first |
| `GET /visits?q=pawar` | the same, but only where the visitor's name or the vehicle contains the text, in any case |
| `GET /visits/inside` | `{"inside": 2}`: how many have no `outAt` yet |
| `GET /flats/A-101/visits` | the visits to this flat, newest first. Every society has an A-101 |
| `POST /visits` | `201` and the new visit |

`POST /visits` takes `visitor`, `flat` and, if there is one, `vehicle`. For Farida, a guard of Lotus Park, the third visit is:

```json
{"id": 7, "society": "lotus", "slip": 3, "visitor": "Asif Shaikh", "flat": "B-110", "vehicle": "", "outAt": null}
```

- `slip` is the number on the paper slip: 1, 2, 3… **in each society**. No visit is ever deleted.
- `society` is always the guard's own. If the request names another one, in the body or in the address, it does not count.

The data (`visits.json`), the table (`register.js`) and the sign-in are given and cannot be changed.
