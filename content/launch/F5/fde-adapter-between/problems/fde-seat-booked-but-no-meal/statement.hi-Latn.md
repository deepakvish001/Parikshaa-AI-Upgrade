Do systems me seat aur khaana ek hi order ki tarah becho: visitor ko dono milein ya kuch nahi. **`server.js` me `POST /combos` theek karo.**

Seat hamari booking me jaati hai, khaana food court ke billing me. Billing baar-baar fail hua to bina paise ki seats bik gayi, aur families ke paas khaana tha par seat nahi.

Body `{"ref": "W-301", "show": "19:00", "seat": "F12", "meal": "MC04"}` hai, hamesha poori; har `ref` ek hi baar aata hai. `systems.js` me chaaron calls dikhti hain. **Pehle seat book karo**: sirf seat wapas di ja sakti hai.

| Kya hua | Status | Jawab |
|---|---|---|
| Dono ho gaye | `201` | `{"ref": "W-301", "ticket": "T-1", "bill": 8801}` |
| Booking `409` kehta hai; khaana order mat karo | `409` | `{"error": "Seat taken"}` |
| Booking me aur koi dikkat; khaana order mat karo | `502` | `{"error": "Booking has a problem"}` |
| Billing `409` kehta hai; seat wapas do | `409` | `{"error": "Meal finished"}` |
| Billing me aur koi dikkat | neeche dekho | |

"Aur koi dikkat" matlab koi bhi doosra status, ya tooti line. Booking me tab seat nahi li gayi. Billing me bill ho sakta hai **ya nahi**: dobara order kabhi mat karo, `GET /bills?ref=…` se dekho:

- Bill hai: `201`, jaise dono ho gaye.
- Bill nahi, `[]`: seat wapas do; `502` aur `{"error": "Billing has a problem"}`.
- Dekhna bhi fail hua: seat rehne do; `202` aur `{"ref", "ticket", "state": "being checked"}`. Mend list me `{"ref", "ticket", "why": "bill not known"}` daalo.

**Wapas dena** `DELETE /seats/T-1` hai:

- `204` ya `404`: seat khaali hai.
- Kuch aur: ek baar aur koshish karo. Wo bhi fail ho to mend list me `{"ref", "ticket", "why": "seat not given back"}` daalo; hamara jawab wahi rehta hai.

Staff ke liye `GET /mend-list` taiyaar hai. Server `process.env.PORT` par sunta hai; tum `express` use kar sakte ho.
