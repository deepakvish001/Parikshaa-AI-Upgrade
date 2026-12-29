Green Park society me 312 flats hain, aur flats ki list upload nahi hui: "too large". To ek colleague ne poore server ke liye body ki limit `50mb` kar di. Mangalvaar raat kisi ajnabi ne us address par baar-baar 40 MB ki body bheji jahan payments collector apne message bhejta hai. Server ki memory khatam ho gayi, aur subah tak koi payment nahi aaya.

**`server.js` me har address ko uski apni limit do**, aur limit paar hone par dhang ka jawab do. `office.js` taiyaar hai.

| Address | Body | Zyada se zyada | Sab sahi ho to |
|---|---|---|---|
| `POST /collector/events` | JSON, jaise `{"id": "pay-77", "flat": "G-12", "amount": 2200}` | 2,048 bytes | `keep(event)`, phir `200` aur `{"received": true}` |
| `POST /office/flats` | text, har flat ki ek line: `G-12,Meera Kulkarni` | 20,000 bytes | `200` aur `{"flats": setFlats(text)}`, yaani kitne flats |

- **Limit se lambi body:** `413` aur `{"error": "Too big", "limit": 2048}`, limit usi address ki. Kuch rakha nahi jaata. Theek limit jitni body le li jaati hai.
- Limit **bytes** ginti hai. Hindi ka ek akshar teen byte leta hai.
- `/collector/events` JSON ki tarah padha jaata hai aur `/office/flats` text ki tarah, bhejne wala `Content-Type` me kuch bhi likhe.
- `/collector/events` par body JSON nahi hai, ya hai hi nahi: `400` aur `{"error": "Not JSON"}`. Saath me bahut badi bhi ho, to jawab `413` hai.

(Message ka signature system ke doosre hisse me jaancha jaata hai; yahan use chhod do.) Server `process.env.PORT` par sunta hai.
