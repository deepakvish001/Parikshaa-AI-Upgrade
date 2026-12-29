Payment message tabhi lo jab signature sahi ho aur wo abhi se 5 minute ke andar bheja gaya ho. **`server.js` me `POST /collector/events` poora karo**; wo abhi samay ke bina jaanchta hai.

B-204 ke kirayedar ne ek baar bhara, December me, par khaate me January aur February bhi paid hain. Kisi ne payments collector ka signed message save kar liya aur har mahine dobara bhejta hai.

Collector ab bhejne ka samay bhi sign karta hai:

- `X-Pay-Time`: jaise `2027-03-01T10:15:00+05:30`
- `X-Pay-Signature`: `<X-Pay-Time>.<body>` ka HMAC SHA-256, chhote hex letters me: header jaisa aaya, ek dot, body jaisi aayi. Secret `process.env.PAY_SECRET` hai.

| | Status | Jawab |
|---|---|---|
| koi header nahi hai, ya signature galat hai | `401` | `{"error": "Not signed by the collector"}` |
| sign hai, par 5 minute se zyada pehle bheja gaya | `401` | `{"error": "Too far from now"}` |
| sign hai, par 5 minute se zyada aage ka samay hai | `401` | wahi |
| sign hai, par `X-Pay-Time` koi samay hi nahi, jaise `soon` | `401` | wahi |
| warna | `200` | `{"received": true}`, `keep(event)` ke baad |

- Theek 5 minute ab bhi sahi hai, ek second zyada nahi.
- `clock.js` ka `now()` abhi ka samay deta hai, milliseconds me.
- Hamara server band tha to collector teen din tak dobara koshish karta hai. Har koshish ka samay aur signature naya hota hai; event ka `paidAt` wahi rehta hai. Aisa der se aaya payment **sahi** hai.

Aazmaane ke liye `POST /collector/sign` ko `{"text": "…"}` do, to us text ka signature milta hai. Server `process.env.PORT` par sunta hai.
