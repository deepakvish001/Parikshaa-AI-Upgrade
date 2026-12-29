Hamare snack orders ko billing system ke codes me badlo, aur uske bills ko wapas hamare words me. **`server.js` me dono routes likho.**

Ticket counters ab snacks bhi bechte hain, aur food court unka bill apne codes me banata hai. Counters ko sirf hamare words dikhne chahiye.

Hamara ek order, aur `POST {BILLING_URL}/bills` par banne wala uska bill:

```json
{"screen": 2, "seat": "F12", "snacks": [{"snack": "popcorn-large", "count": 2}], "paidBy": "upi"}
{"TBL": "S2F12", "LINES": [{"CD": "PC03", "NOS": 2}], "PM": 3}
```

Billing `201` ke saath wahi bill lautata hai, teen aur fields ke saath: `"BILL_NO": 8844`, `"ST": "Q"`, `"AMT": "480.00"` (rupaye, text me).

| Route | Hamara jawab |
|---|---|
| `POST /orders` | `201` aur order |
| `GET /orders` | `200` aur saare orders, billing ke kram me |
| `GET /orders?status=ready` | sirf wahi; billing ka address `/bills?ST=R` hai |

Jawab ke order me `order` (bill ka number), `status`, aur poore **paise** me `total` bhi hote hain:

```json
{"order": 8844, "screen": 2, "seat": "F12", "snacks": [{"snack": "popcorn-large", "count": 2}], "paidBy": "upi", "status": "waiting", "total": 48000}
```

- `codes.json` me `snack`, `paidBy` aur `status` ke codes hain.
- **Counter ka aisa word jo wahan nahi hai:** `400` aur `{"error": "…"}`, apne words me. Billing se mat poochho. Iske alawa counters poora order hi bhejte hain.
- **Billing ka aisa code jo wahan nahi hai:** andaaza kabhi mat lagao. Wo field `"unknown"` ho jaata hai; baaki order hamesha ki tarah dikhao.
- Sabse bade cinema me 11 screens hain. Seat hamesha letter se shuru hoti hai.

Server `process.env.PORT` par sunta hai; tum `express` use kar sakte ho.
