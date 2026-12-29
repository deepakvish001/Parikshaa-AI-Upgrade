Pass each food order on to billing within a time limit, and say truthfully whether a bill was made. **Change `server.js`.**

The food court's billing gets slow at the interval. Counters face a frozen screen and press again, and a family pays twice.

**`POST /orders`** `{"ref": "C7-118", "item": "MC04"}`, always whole, goes to `POST {BILLING_URL}/bills` as it does now.

| Billing | Status | Our answer |
|---|---|---|
| `201` `{"bill": 8801}` | `201` | `{"ref": "C7-118", "state": "billed", "bill": 8801}` |
| `409`: the item is finished | `409` | `{"ref": "C7-118", "state": "not billed", "error": "Item finished"}` |
| no **whole** answer after `process.env.BILL_MS` milliseconds | `504` | `{"ref": "C7-118", "state": "not known", "error": "Billing is slow"}` |
| anything else, also a broken line | `502` | the same with `"error": "Billing has a problem"` |

- `not known`: billing works on after we stop waiting, and may still make the bill.
- Never send an order twice by yourself. **Each** one makes a new bill, even with the same `ref`.

**`GET /orders/:ref`**, new, tells how it ended. Ask `GET {BILLING_URL}/bills?ref=C7-118`: a list, `[{"bill": 8801}]` or `[]`.

- A bill is there: `200` and `{"ref", "state": "billed", "bill"}`. None: `200` and `{"ref", "state": "not billed"}`.
- Slow or anything else: `504` or `502` as above, with the same time limit.
- A `ref` may hold any sign, for example `C7&118`.

The server listens on `process.env.PORT`; you may use `express`.
