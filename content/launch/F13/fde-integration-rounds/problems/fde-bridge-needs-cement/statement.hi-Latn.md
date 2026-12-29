Chhota server banao jisme purchase requests ko sahi kram me sahi approvals milein, aur phir **ek** order jaaye. **`server.js` me routes likho.** Tumhare paas 60 minute hain.

Pul banane wali company ke engineers chat group me cement maangte hain. Baad me kisi ko nahi pata ki kisne kya allow kiya, aur do baar wahi steel do baar order ho gaya.

Header `X-User` user ka naam batata hai. `people.json` har insaan ke roles deta hai: ek insaan ke ek se zyada role ho sakte hain. Requests memory me rakhna kaafi hai. `/waiting` ko chhod kar sab routes request lautate hain:

```json
{"id": "R-1", "item": "Cement, 40 bags", "rupees": 62000, "by": "ravi", "state": "waiting",
 "waitsFor": "accounts", "yes": ["meena"], "no": null, "order": null}
```

| Route | |
|---|---|
| `POST /requests` `{item, rupees}` | `201`. `item` khaali ya sirf spaces nahi, `rupees` 0 se bada whole number, warna `400` |
| `POST /requests/:id/answer` `{answer: "yes"}` ya `{answer: "no", note}` | `200`. No ke saath `note` zaroori hai, warna `400` |
| `PATCH /requests/:id` `{rupees}` | `200`. Sirf uske liye jisne maanga, warna `403`; galat amount par upar jaisa `400` |
| `POST /requests/:id/send` | `200`. Koi bhi, agar order pehli baar me nahi gaya |
| `GET /requests/:id` | `200` |
| `GET /waiting` | `200` aur wo ids jinka jawab **ye user** abhi de sakta hai, sabse purani pehle |

**Kise haan kehna hai, isi kram me**

| Rupees | |
|---|---|
| 50,000 tak | `manager` |
| 5,00,000 tak | `manager`, `accounts` |
| zyada | `manager`, `accounts`, `director` |

**Rules**

1. Sirf wahi jawab de sakta hai jiske paas `waitsFor` wala role hai. Koi **apni** request ka jawab nahi deta, aur koi ek request par **do baar** haan nahi kehta, chahe do role hon. Warna `403`.
2. Ek no par khatam: `state` `refused` hai, `no` `{"who", "note"}` hai.
3. Naya amount har haan ko radd kar deta hai: manager se phir shuru.
4. Aakhri haan ke saath `state` `approved` ho jaata hai. Phir `office.js` ka `placeOrder(request)` call karo. Wo number deta hai: `state` `ordered`, `order` `"PO-1"`.
5. Office band ho to `placeOrder` throw karta hai, aur tab koi order nahi bana. Request `approved` hi rehti hai (jawab phir bhi `200`), jab tak koi `/send` na use kare.
6. Office **har** call par naya order banata hai. Ek hi pal ke do click se do order kabhi nahi banne chahiye.
7. State `waiting` na ho to `waitsFor` `null` hai.
8. Kisi aur state me jawab ya naya amount, ya `approved` na hone par `/send`: `409`. Insaan se pehle state dekho.
9. Anjaan request par `404`, `X-User` nahi hai ya anjaan hai to `401`. Errors ka form `{"error": "…"}` hai.

Server `process.env.PORT` par sunta hai; `express` aur `zod` use kar sakte ho.
