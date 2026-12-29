Har address ko body ke size ki apni limit do, aur limit paar hone par dhang ka jawab do. **`server.js` badlo**; `office.js` taiyaar hai.

Flats ki ek list upload ke liye "too large" thi, to ek colleague ne poore server ki limit `50mb` kar di. Phir kisi ajnabi ne hamare payments webhook par 40 MB ki bodies bheji, memory khatam hui, aur subah tak koi payment nahi aaya.

| Address | Body | Zyada se zyada | Sab sahi ho to |
|---|---|---|---|
| `POST /collector/events` | JSON, jaise `{"id": "pay-77", "flat": "G-12", "amount": 2200}` | 2,048 bytes | `keep(event)`, phir `200` aur `{"received": true}` |
| `POST /office/flats` | text, har flat ki ek line: `G-12,Meera Kulkarni` | 20,000 bytes | `200` aur `{"flats": setFlats(text)}`, yaani kitne flats |

- **Limit se lambi:** `413` aur `{"error": "Too big", "limit": 2048}`, limit usi address ki. Kuch rakha nahi jaata. Theek limit jitni chalti hai.
- Limit **bytes** ginti hai. Hindi ka ek akshar teen byte leta hai.
- Pehle ko JSON aur doosre ko text ki tarah padho, `Content-Type` me kuch bhi likha ho.
- `/collector/events` par body JSON nahi, ya hai hi nahi: `400` aur `{"error": "Not JSON"}`. Saath me bahut badi bhi ho: `413`.

Signature doosri jagah jaancha jaata hai; use chhod do. Server `process.env.PORT` par sunta hai.
