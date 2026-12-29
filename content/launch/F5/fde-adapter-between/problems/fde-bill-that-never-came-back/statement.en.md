In the interval the food court's billing gets slow. The counters in Ujjain then stand before a frozen screen, press again, and a family pays for two trays. Devika, who runs the counters, asks for two things: **an end to the waiting, and a true sentence about what happened.** Change `server.js`.

**`POST /orders`** `{"ref": "C7-118", "item": "MC04"}`, always whole, goes to `POST {BILLING_URL}/bills` as it does now.

| Billing | Status | Our answer |
|---|---|---|
| `201` `{"bill": 8801}` | `201` | `{"ref": "C7-118", "state": "billed", "bill": 8801}` |
| `409`: the item is finished | `409` | `{"ref": "C7-118", "state": "not billed", "error": "Item finished"}` |
| no **whole** answer after `process.env.BILL_MS` milliseconds | `504` | `{"ref": "C7-118", "state": "not known", "error": "Billing is slow"}` |
| anything else, also a broken line | `502` | the same with `"error": "Billing has a problem"` |

- When we stop waiting, billing goes on working: the bill may well be made. Therefore `not known`.
- Billing makes a new bill for **each** order it gets, even with the same `ref`. Never send one a second time by yourself.

**`GET /orders/:ref`**, new, tells the counter how it ended. Ask `GET {BILLING_URL}/bills?ref=C7-118`: a list, `[{"bill": 8801}]` or `[]`.

- A bill is there: `200` and `{"ref", "state": "billed", "bill"}`. None: `200` and `{"ref", "state": "not billed"}`.
- Slow or anything else: `504` or `502` as above. The time limit holds here too.
- A `ref` may hold any sign, for example `C7&118`.

The server listens on `process.env.PORT`; you may use `express`.
