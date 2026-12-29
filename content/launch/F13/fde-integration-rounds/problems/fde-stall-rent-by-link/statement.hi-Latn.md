**Round:** 60 minute, customer ka ek page, ek chhota server.

> Nagpur ke winter fair me 400 stalls hain. Har stall ko ek link milta hai aur wo phone par rent bharta hai, kuch log do-teen hisson me. Humein ek text din se teen din pehle chahiye, ek usi din, aur ek teen din baad. Jisne ek hafte baad bhi nahi diya, use hum khud call karenge. Pichhle saal un logon ko bhi reminder gaye jo de chuke the. Ye dobara nahi hona chahiye.

`pay.js` se `PAY_URL` aur `texts.js` se `sendText(phone, text)` diye hue hain; text na jaaye to ye error throw karta hai. Rents memory me rakhna kaafi hai. **`server.js` me ye routes likho:**

| Route | Jawab |
|---|---|
| `POST /rents` `{"stall": "B-12", "phone": "9822011111", "paise": 250000, "due": "2027-01-20"}` | `POST PAY_URL/links` ko `{ref: stall, paise}` bhejta hai, jo `201` `{"link": "L-1", "url": "https://pay.example/L-1"}` deta hai. Phir `201` `{"stall": "B-12", "url": "https://pay.example/L-1", "left": 250000}`. Stall pehle se hai: `200`, wahi form, naya link nahi. Payment company fail ho: `502`, aur kuch nahi rakha jaata |
| `GET /rents/:stall` | `200` aur wahi form, ya `404` |
| `POST /pay-events` | Payment company se, neeche dekho |
| `POST /reminders/run` `{"today": "2027-01-17"}` | Office ke scheduler se, har subah: `200` `{"sent": ["B-12"], "failed": [], "call": []}`, stalls usi kram me jisme jode gaye |

**`POST /pay-events`** `{"id": "e-1", "link": "L-1", "paise": 100000}` laata hai. `X-Pay-Signature` jaisi aayi waisi body ka HMAC SHA-256 hai, chhote hex letters me, `process.env.PAY_SECRET` ke saath. Galat hai ya nahi hai: `401`. Warna `200`, us link par bhi jise hum nahi jaante. Wahi `id` dobara aa sakti hai aur ek hi baar gini jaati hai. `left` kabhi 0 se neeche nahi jaata.

**Ek run**

- Teen steps hain: `due` se 3 din pehle, `due` par, 3 din baad. Ek stall ko har step **zyada se zyada ek baar** milta hai, aur `left` 0 hone par kuch bhi nahi.
- Scheduler ek-do subah chhod sakta hai. Tab sirf **sabse naya** step jaata hai jo aa chuka hai, purane saath me nahi.
- Text hai `Stall B-12: Rs 1500.00 left, due 2027-01-20. https://pay.example/L-1`, **abhi** jo baaki hai uske saath.
- Text na jaaye to stall `failed` me aata hai; agla run use dobara bhejta hai. Baaki stalls ko unka text milta hai.
- `due` ke 7 din baad se koi text nahi. Stall har run me `call` me hota hai, jab tak wo poora na de de.
- Scheduler kabhi-kabhi ek subah ke liye do baar call karta hai, ek hi pal me bhi. Kisi ko text do baar nahi jaata.

Try karne ke liye `POST /desk/pay`, body `{"link": "L-1", "paise": 100000}`, ek payment khelta hai: company phir humein apna signed event bhejti hai aur batati hai ki humne kya jawab diya. Errors ka form `{"error": "…"}` hai, words aapke. Server `process.env.PORT` par sunta hai; `express` aur `zod` use kar sakte ho.
