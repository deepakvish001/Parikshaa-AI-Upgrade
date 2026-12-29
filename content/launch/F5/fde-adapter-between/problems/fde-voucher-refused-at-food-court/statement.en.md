With some tickets the Ratlam cinema gives a snack voucher. At the food court Sunita scans it, and last week her screen said only `RC 17`. She thought that the scanner was broken and gave the snack away. Billing answers **always with status `200`**; whether it went well is written inside, in its `RC`. **Change `server.js` so that its errors become ours.**

`POST /vouchers/TK-5001/redeem` sends `{"V": "TK-5001"}` to `POST {BILLING_URL}/redeem`, as it does now. Then:

| Billing's `RC` | Status | Our answer |
|---|---|---|
| `"00"`, with `AMT` in paise | `200` | `{"voucher": "TK-5001", "paise": 15000}` |
| `"17"`: used before | `409` | `{"error": "This voucher is used already"}` |
| `"21"`: unknown | `404` | `{"error": "No such voucher"}` |
| `"90"`: too busy, `WAIT` holds seconds | `503` | `{"error": "Billing is busy"}` and the header `Retry-After` with those seconds |
| anything else | `502` | `{"error": "Billing has a problem", "ref": "…"}` |

- **Anything else** is every other `RC`, an answer that is not JSON, a status other than `200` whatever stands inside, and a broken line. `"40"` belongs here as well: billing does not know *our* terminal, and Sunita cannot help that.
- `ref` is a text that you make anew for each such failure. Write one line in the log that holds this `ref`, and also billing's `RC` and `MSG` if it sent them. So the help desk can find the case.
- **Billing's `MSG` is never in an answer.** It may hold the mobile number of a visitor.
- One bad answer must not stop the server.

The server listens on `process.env.PORT`; you may use `express`.
