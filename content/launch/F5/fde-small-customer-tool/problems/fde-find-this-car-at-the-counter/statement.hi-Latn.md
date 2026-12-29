Nashik ke front office par ek aadmi khada hai aur kehta hai "MH 15 AB 1203". Leena ise network ke purane program me likhti hai, kuch nahi milta, aur wo us gaadi ki doosri file khol deti hai jo saalon se yahin aati hai: ek workshop `MH15AB1203` likhta hai, doosra `mh-15-cd-1203`.

Har raat sab workshops ke job cards hamare tool me sync hote hain. `cards.js` unhe deta hai. **`server.js` me search page `GET /cards?q=…` likho.**

- Form upar rehta hai: field `Car number, phone or name`, jisme likha hua bana rehta hai, aur button `Search`.
- **Card milta hai** agar uske car number, phone ya name ka koi bhi hissa mele. Capital aur small letters barabar hain. Car number aur phone me space aur `-` nahi gine jaate, na card par, na likhe hue me.
- Form ke neeche `role="status"` wala element inme se ek baat kehta hai:

| | |
|---|---|
| Kuch nahi likha, ya sirf space aur `-` | `Type a car number, a phone or a name.` Table nahi |
| `q` se koi card nahi mila | `No card for "KA 01". The last sync was at 28 Dec, 11:40 pm.` Table nahi. Time `syncedAt` hai |
| 20 tak cards | `Found: 3.` |
| Usse zyada | `Found: 37. The newest 20 are below.` |

- Table ke `tbody` me har card ki ek row, sabse naya `at` pehle, zyada se zyada 20. Cells: car number, name, phone, work, aur din, jaise `2026-12-26`. Text waise hi jaise card par hai.

`page.js` page ka frame `page(title, body)` deta hai, aur `esc(text)`, jo text ko page ke liye safe banata hai. Server `process.env.PORT` par sunta hai; `express` use kar sakte ho.
