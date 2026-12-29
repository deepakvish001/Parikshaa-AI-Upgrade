Interval me food court ka billing slow ho jaata hai. Ujjain ke counters tab jami hui screen ke saamne khade rehte hain, dobara dabaate hain, aur ek family do tray ke paise deti hai. Counters sambhalne wali Devika do cheezein maangti hai: **intezaar ka ant, aur kya hua iska sachcha sentence.** `server.js` badlo.

**`POST /orders`** `{"ref": "C7-118", "item": "MC04"}`, hamesha poora, `POST {BILLING_URL}/bills` par jaata hai, jaise abhi.

| Billing | Status | Hamara jawab |
|---|---|---|
| `201` `{"bill": 8801}` | `201` | `{"ref": "C7-118", "state": "billed", "bill": 8801}` |
| `409`: item khatam | `409` | `{"ref": "C7-118", "state": "not billed", "error": "Item finished"}` |
| `process.env.BILL_MS` milliseconds baad bhi **poora** jawab nahi | `504` | `{"ref": "C7-118", "state": "not known", "error": "Billing is slow"}` |
| aur kuch bhi, tooti line bhi | `502` | wahi, par `"error": "Billing has a problem"` |

- Hum intezaar chhod dein tab bhi billing kaam karta rehta hai: bill ban bhi sakta hai. Isliye `not known`.
- Billing ko **jitni baar** order mile, utne naye bill banata hai, `ref` wahi ho tab bhi. Apni taraf se koi order dobara kabhi mat bhejo.

**`GET /orders/:ref`** naya hai, ye counter ko batata hai ki ant me kya hua. `GET {BILLING_URL}/bills?ref=C7-118` se poochho: ek list, `[{"bill": 8801}]` ya `[]`.

- Bill hai: `200` aur `{"ref", "state": "billed", "bill"}`. Nahi hai: `200` aur `{"ref", "state": "not billed"}`.
- Slow ya aur kuch: upar ki tarah `504` ya `502`. Time limit yahan bhi hai.
- `ref` me koi bhi sign ho sakta hai, jaise `C7&118`.

Server `process.env.PORT` par sunta hai; aap `express` use kar sakte ho.
