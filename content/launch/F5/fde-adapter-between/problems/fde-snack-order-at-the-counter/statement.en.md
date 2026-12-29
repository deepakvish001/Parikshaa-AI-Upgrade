At a cinema in Indore, a ticket counter can now sell a snack that is brought to the seat. The food court bills it in a system of its own, and that system speaks in codes. **Write the two routes in `server.js`** so that the counters see our words only.

An order of ours, and the bill it becomes at `POST {BILLING_URL}/bills`:

```json
{"screen": 2, "seat": "F12", "snacks": [{"snack": "popcorn-large", "count": 2}], "paidBy": "upi"}
{"TBL": "S2F12", "LINES": [{"CD": "PC03", "NOS": 2}], "PM": 3}
```

Billing answers `201` with the same bill and three more fields: `"BILL_NO": 8844`, `"ST": "Q"`, `"AMT": "480.00"` (rupees, as text).

| Route | Our answer |
|---|---|
| `POST /orders` | `201` and the order |
| `GET /orders` | `200` and all orders, in billing's sequence |
| `GET /orders?status=ready` | only those; billing's address is `/bills?ST=R` |

An order in an answer has the four fields above, and also `order` (the bill's number), `status`, and `total` in whole **paise**:

```json
{"order": 8844, "screen": 2, "seat": "F12", "snacks": [{"snack": "popcorn-large", "count": 2}], "paidBy": "upi", "status": "waiting", "total": 48000}
```

- `codes.json` holds the codes for `snack`, `paidBy` and `status`.
- **A word from a counter that is not there:** `400` and `{"error": "…"}`, your own words. Billing is not asked. Apart from that, the counters send whole orders.
- **A code from billing that is not there:** never guess. That field becomes `"unknown"`, and the rest of the order is shown as usual.
- The biggest cinema has 11 screens. A seat starts with a letter.

The server listens on `process.env.PORT`; you may use `express`.
