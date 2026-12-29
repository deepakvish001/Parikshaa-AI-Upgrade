In Jabalpur one button sells a seat and a meal together. The seat goes into our booking, the meal into the food court's billing. On Diwali evening billing kept failing: eleven seats stood there as sold though nobody had paid, and two families had a paid meal but no seat. **Mend `POST /combos` in `server.js`**: a visitor gets both or neither, and what we cannot settle reaches a person.

The body is `{"ref": "W-301", "show": "19:00", "seat": "F12", "meal": "MC04"}`, always whole; each `ref` comes once. `systems.js` shows all four calls. **Book the seat first**: it can be given back, a bill cannot.

| What happened | Status | Answer |
|---|---|---|
| Both are done | `201` | `{"ref": "W-301", "ticket": "T-1", "bill": 8801}` |
| Booking says `409`; order no meal | `409` | `{"error": "Seat taken"}` |
| Other trouble at booking: no seat is taken, order no meal | `502` | `{"error": "Booking has a problem"}` |
| Billing says `409`; give the seat back | `409` | `{"error": "Meal finished"}` |
| Other trouble at billing | see below | |

"Other trouble" is any other status, or a broken line. At billing there may then be a bill **or not**. Never order twice; look with `GET /bills?ref=…`:

- A bill is there: `201`, as when both are done.
- No bill, `[]`: give the seat back; `502` and `{"error": "Billing has a problem"}`.
- Looking fails too: keep the seat; `202` and `{"ref", "ticket", "state": "being checked"}`. Put `{"ref", "ticket", "why": "bill not known"}` on the mend list.

**Giving back** is `DELETE /seats/T-1`. The seat is free after `204`, and after `404` too: there is no such ticket any more. After anything else try once more. If that fails as well, put `{"ref", "ticket", "why": "seat not given back"}` on the mend list; our answer stays the same.

The staff read the list at `GET /mend-list`, which is ready. The server listens on `process.env.PORT`; you may use `express`.
