Jabalpur me ek button seat aur khaana saath bechta hai. Seat hamari booking me jaati hai, khaana food court ke billing me. Diwali ki shaam billing baar-baar fail hua: gyarah seats biki hui dikh rahi thi jabki kisi ne paise nahi diye the, aur do families ke paas paid khaana tha par seat nahi. **`server.js` me `POST /combos` theek karo**: visitor ko dono milein ya kuch nahi, aur jo hum suljha na paayein wo kisi insaan tak pahunche.

Body `{"ref": "W-301", "show": "19:00", "seat": "F12", "meal": "MC04"}` hai, hamesha poori; har `ref` ek hi baar aata hai. `systems.js` me chaaron calls dikhti hain. **Pehle seat book karo**: wo wapas di ja sakti hai, bill nahi.

| Kya hua | Status | Jawab |
|---|---|---|
| Dono ho gaye | `201` | `{"ref": "W-301", "ticket": "T-1", "bill": 8801}` |
| Booking `409` kehta hai; khaana order mat karo | `409` | `{"error": "Seat taken"}` |
| Booking me aur koi dikkat: seat nahi li gayi, khaana order mat karo | `502` | `{"error": "Booking has a problem"}` |
| Billing `409` kehta hai; seat wapas do | `409` | `{"error": "Meal finished"}` |
| Billing me aur koi dikkat | neeche dekho | |

"Aur koi dikkat" matlab koi bhi doosra status, ya tooti line. Billing me tab bill ho sakta hai **ya nahi**. Dobara order kabhi mat karo; `GET /bills?ref=…` se dekho:

- Bill hai: `201`, jaise dono ho gaye.
- Bill nahi, `[]`: seat wapas do; `502` aur `{"error": "Billing has a problem"}`.
- Dekhna bhi fail hua: seat rehne do; `202` aur `{"ref", "ticket", "state": "being checked"}`. Mend list me `{"ref", "ticket", "why": "bill not known"}` daalo.

**Wapas dena** `DELETE /seats/T-1` hai. `204` ke baad seat khaali hai, aur `404` ke baad bhi: aisa ticket ab hai hi nahi. Kuch aur aaye to ek baar aur koshish karo. Wo bhi fail ho to mend list me `{"ref", "ticket", "why": "seat not given back"}` daalo; hamara jawab wahi rehta hai.

Staff ye list `GET /mend-list` par padhta hai, jo taiyaar hai. Server `process.env.PORT` par sunta hai; aap `express` use kar sakte ho.
