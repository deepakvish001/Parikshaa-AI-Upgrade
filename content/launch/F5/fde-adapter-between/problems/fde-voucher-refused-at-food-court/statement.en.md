Turn the billing system's own error codes into clear HTTP answers when a snack voucher is used. **Change `server.js`.**

Billing answers **always with status `200`**; whether it went well stands inside, in `RC`. Sunita at the food court saw only `RC 17` and gave the snack away.

`POST /vouchers/TK-5001/redeem` sends `{"V": "TK-5001"}` to `POST {BILLING_URL}/redeem`, as it does now. Then:

| Billing's `RC` | Status | Our answer |
|---|---|---|
| `"00"`, with `AMT` in paise | `200` | `{"voucher": "TK-5001", "paise": 15000}` |
| `"17"`: used before | `409` | `{"error": "This voucher is used already"}` |
| `"21"`: unknown | `404` | `{"error": "No such voucher"}` |
| `"90"`: too busy, `WAIT` holds seconds | `503` | `{"error": "Billing is busy"}` and the header `Retry-After` with those seconds |
| anything else | `502` | `{"error": "Billing has a problem", "ref": "…"}` |

- **Anything else** is every other `RC`, an answer that is not JSON, a status other than `200` whatever stands inside, and a broken line. `"40"` belongs here too: billing does not know *our* terminal.
- `ref` is a new text for each such failure. Write one log line with this `ref`, and with billing's `RC` and `MSG` if it sent them.
- **Billing's `MSG` is never in an answer.** It may hold a visitor's mobile number.
- One bad answer must not stop the server.

The server listens on `process.env.PORT`; you may use `express`.
