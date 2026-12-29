Sell a seat and a meal as one order across two systems: the visitor gets both or neither. **Mend `POST /combos` in `server.js`.**

The seat goes into our booking, the meal into the food court's billing. When billing kept failing, seats were sold that nobody had paid, and families had a meal but no seat.

The body is `{"ref": "W-301", "show": "19:00", "seat": "F12", "meal": "MC04"}`, always whole; each `ref` comes once. `systems.js` shows all four calls. **Book the seat first**: only a seat can be given back.

| What happened | Status | Answer |
|---|---|---|
| Both are done | `201` | `{"ref": "W-301", "ticket": "T-1", "bill": 8801}` |
| Booking says `409`; order no meal | `409` | `{"error": "Seat taken"}` |
| Other trouble at booking; order no meal | `502` | `{"error": "Booking has a problem"}` |
| Billing says `409`; give the seat back | `409` | `{"error": "Meal finished"}` |
| Other trouble at billing | see below | |

"Other trouble" is any other status, or a broken line. At booking no seat is taken then. At billing there may be a bill **or not**: never order twice, look with `GET /bills?ref=…`:

- A bill is there: `201`, as when both are done.
- No bill, `[]`: give the seat back; `502` and `{"error": "Billing has a problem"}`.
- Looking fails too: keep the seat; `202` and `{"ref", "ticket", "state": "being checked"}`. Put `{"ref", "ticket", "why": "bill not known"}` on the mend list.

**Giving back** is `DELETE /seats/T-1`:

- `204` or `404`: the seat is free.
- Anything else: try once more. If that fails as well, put `{"ref", "ticket", "why": "seat not given back"}` on the mend list; our answer stays the same.

`GET /mend-list`, for the staff, is ready. The server listens on `process.env.PORT`; you may use `express`.
