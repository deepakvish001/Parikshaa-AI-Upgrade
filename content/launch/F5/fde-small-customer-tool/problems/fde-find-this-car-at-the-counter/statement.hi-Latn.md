**`server.js` me search page `GET /cards?q=…` likho**, jo car number, phone ya name se job cards dhoondhe.

Workshops car number kai tarah likhti hain, jaise `MH15AB1203` ya `mh-15-cd-1203`. "MH 15 AB 1203" par purana program kuch nahi dhoondh paata, aur front office ki Leena jaani hui gaadi ki doosri file khol deti hai.

`cards.js` sab workshops ke job cards deta hai, jo har raat sync hote hain.

- Form hamesha upar: field `Car number, phone or name`, jisme likha hua bana rehta hai, aur button `Search`.
- **Card milta hai** agar uske car number, phone ya name ka koi bhi hissa mele. Capital aur small letters barabar hain. Car number aur phone me space aur `-` nahi gine jaate, na card par, na likhe hue me.
- Form ke neeche `role="status"` wala element inme se ek baat kehta hai:

| | |
|---|---|
| Kuch nahi likha, ya sirf space aur `-` | `Type a car number, a phone or a name.` Table nahi |
| `q` se koi card nahi mila | `No card for "KA 01". The last sync was at 28 Dec, 11:40 pm.` Table nahi. Time `syncedAt` hai |
| 20 tak cards | `Found: 3.` |
| Usse zyada | `Found: 37. The newest 20 are below.` |

- Table ke `tbody` me har card ki ek row, sabse naya `at` pehle, zyada se zyada 20. Cells: car number, name, phone, work, aur din, jaise `2026-12-26`. Text waise hi jaise card par hai.

`page.js` `page(title, body)` (frame) aur `esc(text)` deta hai, jo text ko page ke liye safe banata hai. Server `process.env.PORT` par sunta hai; `express` use kar sakte ho.
