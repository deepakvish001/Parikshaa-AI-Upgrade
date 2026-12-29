Silver Oak me resident payments collector se ₹200 bharta hai, aur hamara server swimming pool ka guest pass print karta hai. Sunday ko ek message chaar minute me 60 baar aaya, aur printer ne 60 pass bana diye. Har copy collector ka asli message thi, signed aur taaza. Message me koi id nahi hoti, aur ek flat sach me lagataar do pass khareed sakta hai.

Isliye collector ab `X-Pay-Nonce` jodta hai: ek text jise wo **doosri baar bhejne me kabhi use nahi karta**. Nonce aur samay dono signature ke andar hain.

**`server.js` me `POST /collector/events` likho.** Aapke liye taiyaar: `signed.js` ka `isSigned(req)` `true` deta hai jab signature milta ho, saare headers hon, aur `X-Pay-Time` `now()` se zyada se zyada 5 minute pehle ya baad ka ho. `nonces.js` aapki apni shape ki ek list file me rakhta hai: `await readNonces()` aur `await writeNonces(list)`, 20 ms har ek.

| | Status | Jawab |
|---|---|---|
| `isSigned` mana kare | `401` | `{"error": "Not accepted"}` |
| nonce pehle use ho chuka hai | `409` | `{"error": "Already used"}` |
| warna | `200` | `{"pass": 1}`, wo number jo `printPass(flat)` deta hai |

- Nonce tabhi use hua gina jaata hai jab wo aise message ke saath aaye jise `isSigned` maane.
- Copies **ek hi pal me** aa sakti hain: ek ko pass milta hai, baaki ko `409`.
- Restart ke baad bhi use ho chuke nonce yaad rehte hain.
- List hamesha badhti nahi reh sakti. Har maane gaye message ke baad usme sirf wahi nonce hon jinka message `isSigned` abhi ya aage bhi maan sakta hai. Us message ko socho jiska samay hamari ghadi se thoda aage hai.

`GET /office/nonces` (list kitni lambi hai) aur `GET /office/passes` taiyaar hain. Aazmaane ke liye `POST /collector/sign` hai `{"text": "<time>.<nonce>.<body>"}` ke saath, aur `POST /clock` `{"minutes": 6}` ke saath. Server `process.env.PORT` par sunta hai.
