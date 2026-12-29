Sunrise Enclave me B-204 ke kirayedar ne maintenance ek baar bhara, December me. Hamare khaate me wo January aur February me bhi paid dikhta hai. Kisi ne collector ka December wala message save kar liya tha aur har mahine wahi hume dobara bhejta hai. Message asli hai, signature sahi hai. (Dekhi hui ids ki hamari list har mahine ke ant me khaali hoti hai, isliye usse madad nahi mili.)

Collector ab ye bhi batata hai ki **kab** bheja, aur uspar bhi sign karta hai:

- `X-Pay-Time`: bhejne ka samay, jaise `2027-03-01T10:15:00+05:30`
- `X-Pay-Signature`: `<X-Pay-Time>.<body>` ka HMAC SHA-256, chhote hex letters me: header jaisa aaya, ek dot, body jaisi aayi. Secret `process.env.PAY_SECRET` hai.

**`server.js` me `POST /collector/events` poora karo.** Wo abhi purane tareeke se jaanchta hai, samay ke bina.

| | Status | Jawab |
|---|---|---|
| koi header nahi hai, ya signature galat hai | `401` | `{"error": "Not signed by the collector"}` |
| sign hai, par 5 minute se zyada pehle bheja gaya | `401` | `{"error": "Too far from now"}` |
| sign hai, par 5 minute se zyada aage ka samay hai | `401` | wahi |
| sign hai, par `X-Pay-Time` koi samay hi nahi, jaise `soon` | `401` | wahi |
| warna | `200` | `{"received": true}`, `keep(event)` ke baad |

- Theek 5 minute ab bhi sahi hai, ek second zyada nahi.
- `clock.js` ka `now()` abhi ka samay deta hai, milliseconds me.
- Hamara server band tha to collector teen din tak dobara koshish karta hai. Har koshish ka naya samay aur naya signature hota hai; event ka `paidAt` wahi rehta hai. Aisa der se aaya payment **sahi** hai.

Aazmaane ke liye `POST /collector/sign` ko `{"text": "…"}` do, to us text ka signature milta hai. Server `process.env.PORT` par sunta hai.
