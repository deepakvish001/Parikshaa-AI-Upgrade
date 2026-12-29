Har payment message par ek pool pass print karo, aur message ki har copy ko mana karo. **`server.js` me `POST /collector/events` likho.**

Ek message chaar minute me 60 baar aaya, aur humne 60 pass print kar diye. Har copy signed aur taaza thi. Message me koi id nahi hoti, aur ek flat sach me lagataar do pass khareed sakta hai.

Isliye payments collector ab `X-Pay-Nonce` jodta hai: ek text jise wo **doosri baar bhejne me kabhi use nahi karta**. Nonce aur samay dono signature ke andar hain.

- `signed.js` ka `isSigned(req)`: `true` jab signature milta ho, saare headers hon, aur `X-Pay-Time` `now()` se zyada se zyada 5 minute pehle ya baad ka ho.
- `nonces.js` ek list file me rakhta hai, jiski shape tum chuno: `await readNonces()` aur `await writeNonces(list)`, 20 ms har ek.

| | Status | Jawab |
|---|---|---|
| `isSigned` mana kare | `401` | `{"error": "Not accepted"}` |
| nonce pehle use ho chuka hai | `409` | `{"error": "Already used"}` |
| warna | `200` | `{"pass": 1}`, wo number jo `printPass(flat)` deta hai |

1. Nonce tabhi use hua gina jaata hai jab wo aise message ke saath aaye jise `isSigned` maane.
2. Copies **ek hi pal me** aa sakti hain: ek ko pass milta hai, baaki ko `409`.
3. Restart ke baad bhi use ho chuke nonce yaad rehte hain.
4. List hamesha badhti nahi reh sakti. Har maane gaye message ke baad usme sirf wahi nonce hon jinka message `isSigned` abhi ya aage bhi maan sakta hai. Us message ko socho jiska samay hamari ghadi se thoda aage hai.

`GET /office/nonces` (list ki lambai) aur `GET /office/passes` taiyaar hain. Aazmaane ke liye: `POST /collector/sign` `{"text": "<time>.<nonce>.<body>"}` ke saath, aur `POST /clock` `{"minutes": 6}` ke saath. Server `process.env.PORT` par sunta hai.
