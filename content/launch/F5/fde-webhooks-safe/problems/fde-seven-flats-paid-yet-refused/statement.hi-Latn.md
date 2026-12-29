Har payment message ka signature jaancho, aur collector ka har asli message lo. **`server.js` ko theek karo.**

Payments collector har payment par hamare server ko message bhejta hai. Ek society ke treasurer likhte hain ki saat flats ne Monday ko bhara, par collector saaton ko *refused by you, 401* dikhata hai. Baaki aa gaye.

```json
{"id": "pay-501", "flat": "A-302", "amount": 1800}
```

Kisne bheja, ye header `X-Pay-Signature` saabit karta hai: body ka HMAC SHA-256, secret `process.env.PAY_SECRET` ke saath, chhote hex letters me. **Body byte-byte gini jaati hai, bilkul waisi jaisi bheji gayi.**

| `POST /collector/events` | Status | Jawab |
|---|---|---|
| signature sahi | `200` | `{"received": true}`, `keep(event, "collector")` ke baad |
| signature nahi hai ya galat hai | `401` | `{"error": "Not signed by the collector"}` |
| signature sahi, par body JSON nahi, jaise `ping` | `400` | `{"error": "Not JSON"}` |

- Signature sabse pehle dekha jaata hai: bina signature ka `ping` `401` hai.
- Ek space zyada ho to wo doosri body hai. Purane signature ke saath uska jawab `401` hai.
- `POST /office/cash`, jo cash JSON me leta hai, aaj chalta hai aur aage bhi chalna chahiye.

Aazmaane ke liye `POST /collector/sign` ko `{"text": "…"}` do (`collector.js` me), to text ka signature milta hai. Server `process.env.PORT` par sunta hai.
