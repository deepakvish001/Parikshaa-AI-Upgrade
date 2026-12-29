Har food order ko time limit ke andar billing tak pahunchao, aur sach batao ki bill bana ya nahi. **`server.js` badlo.**

Interval me food court ka billing slow hota hai. Counters jami screen dekh kar dobara dabaate hain, aur ek family do baar paise deti hai.

**`POST /orders`** `{"ref": "C7-118", "item": "MC04"}`, hamesha poora, `POST {BILLING_URL}/bills` par jaata hai, jaise abhi.

| Billing | Status | Hamara jawab |
|---|---|---|
| `201` `{"bill": 8801}` | `201` | `{"ref": "C7-118", "state": "billed", "bill": 8801}` |
| `409`: item khatam | `409` | `{"ref": "C7-118", "state": "not billed", "error": "Item finished"}` |
| `process.env.BILL_MS` milliseconds baad bhi **poora** jawab nahi | `504` | `{"ref": "C7-118", "state": "not known", "error": "Billing is slow"}` |
| aur kuch bhi, tooti line bhi | `502` | wahi, par `"error": "Billing has a problem"` |

- `not known`: hum intezaar chhod dein tab bhi billing kaam karta hai, aur bill ban sakta hai.
- Apni taraf se order dobara kabhi mat bhejo. **Har** ek par naya bill banta hai, `ref` wahi ho tab bhi.

**`GET /orders/:ref`** naya hai aur batata hai ki ant me kya hua. `GET {BILLING_URL}/bills?ref=C7-118` se poochho: ek list, `[{"bill": 8801}]` ya `[]`.

- Bill hai: `200` aur `{"ref", "state": "billed", "bill"}`. Nahi hai: `200` aur `{"ref", "state": "not billed"}`.
- Slow ya aur kuch: upar ki tarah `504` ya `502`, wahi time limit.
- `ref` me koi bhi sign ho sakta hai, jaise `C7&118`.

Server `process.env.PORT` par sunta hai; tum `express` use kar sakte ho.
