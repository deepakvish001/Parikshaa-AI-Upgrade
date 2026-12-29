Sahyadri Heights ke treasurer Deshpande ji likhte hain: "Somvaar ko saat flats ne maintenance bhara. Payments collector saaton ko *refused by you, 401* dikhata hai. Baaki 60 aa gaye."

Collector ek company hai jo residents ke payment leti hai aur har payment par hamare server ko ek message bhejti hai:

```json
{"id": "pay-501", "flat": "A-302", "amount": 1800}
```

Kisne bheja, ye header `X-Pay-Signature` saabit karta hai: body ka HMAC SHA-256, secret `process.env.PAY_SECRET` ke saath, chhote hex letters me. **Body byte-byte gini jaati hai, bilkul waisi jaisi bheji gayi.**

**`server.js` ko theek karo** taaki collector ka har message liya jaaye.

| `POST /collector/events` | Status | Jawab |
|---|---|---|
| signature sahi | `200` | `{"received": true}`, aur payment `keep(event, "collector")` se rakha jaata hai |
| signature nahi hai ya galat hai | `401` | `{"error": "Not signed by the collector"}` |
| signature sahi, par body JSON nahi hai (unka connection test sirf word `ping` bhejta hai) | `400` | `{"error": "Not JSON"}` |

- Signature sabse pehle dekha jaata hai: bina signature ka `ping` `401` hai.
- Jis body ka matlab wahi ho par ek space zyada ho, wo doosri body hai. Purane signature ke saath uska jawab `401` hai.
- `POST /office/cash`, jahan Deshpande ji cash ko JSON me likhte hain, aaj chalta hai aur aage bhi chalna chahiye.

`collector.js` aazmaane ke liye hai: `POST /collector/sign` ko `{"text": "…"}` do, to wo signature milta hai jo collector is text ke liye bhejta. Server `process.env.PORT` par sunta hai.
