**Round:** 60 minute, customer ka ek page, ek chhota server.

> Hum Karnal me tractors bechte aur repair karte hain. Showroom ki apni customer list hai, workshop ki apni, aur kisaan wahi hain. Kisaan apna naya number workshop ko deta hai, aur showroom purane par call karta rehta hai. Ek baar humne "jo list nayi, wo jeete" try kiya: 300 purane phone numbers wapas aa gaye. Dono ko ek jaisa rakho, hamare rules se.

`systems.js` `showroom` aur `workshop` deta hai. Dono me `await list()` (saare records), `await change(id, fields)` aur `await add(fields)` hai, jo nayi id deta hai. Aakhri do **throw** karte hain agar system mana kare. Record `{id, name, phone, village}` hai; koi kabhi delete nahi hota.

`memory.js` disk par ek JSON value rakhta hai: `load()` aur `save(value)`. Shuru me usme hai

```json
{"pairs": [{"showroom": "s-1", "workshop": "w-7", "base": {"name": "…", "phone": "…", "village": "…"}}], "conflicts": []}
```

Ek pair ke do records ek hi kisaan hain. `base` me fields waise hain jaise tab the jab dono sides aakhri baar ek jaisi thi. Isme aap aur bhi rakh sakte ho.

**`POST /sync`** lists ko field-dar-field compare karta hai:

| `base` ke baad se | Kya karna hai |
|---|---|
| Field sirf ek side ne badla | Doosri side par likho |
| Dono ne badla, ek hi value par | Kuch nahi likhna, dono ek jaise hain |
| Dono ne, alag values par: `phone` | **Workshop** wala showroom ko jaata hai |
| Dono ne, alag values par: `village` | **Showroom** wala workshop ko jaata hai |
| Dono ne, alag values par: `name` | **Conflict**: kisi ko mat badlo, insaan tay karega |

- Sirf wahi fields bhejo jo badalne hain, ek record ke saare fields ek hi call me.
- Record jiska pair nahi: doosri side ke kisi bina pair wale record ka wahi `phone` ho to dono pair ban jaate hain (`base` nahi hai, isliye jo bhi field alag hai wo dono ka badla hua gina jaata hai). Warna use doosri side me add karo.
- Koi system ek write mana kare to baaki chalte rehte hain, aur agla sync use dobara try karta hai.
- Jawab: `{"added": 0, "changed": 2, "conflicts": 1, "failed": 0}`: `add` aur `change` ki calls jo ho gayin, conflicts jo ab khule hain, calls jo mana hui.
- Achhe sync ke turant baad doosra sync kuch nahi likhta. Ek hi pal ke do sync, ya beech me restart, kisi ko do baar add nahi karte.

**`GET /conflicts`** aakhri sync ke wo conflicts deta hai jo ab bhi khule hain, pairs ke kram me: `[{"id": "s-1", "field": "name", "showroom": "Gurnam Singh", "workshop": "Gurnam S. Virk"}]`; `id` showroom wali hai.

**`POST /conflicts/:id`** `{"take": "workshop"}` ya `{"take": "showroom"}` us side ka naam doosri side par likhta hai: `200` `{"name": "Gurnam S. Virk"}`, aur conflict khatam. Conflict nahi hai to `404`, koi aur `take` ho to `400`, system mana kare to `502`; tab wo khula rehta hai.

Try karne ke liye `GET /desk/showroom`, `PATCH /desk/showroom/s-1` aur `POST /desk/showroom` ek salesperson khelte hain; `workshop` ke liye bhi wahi. Errors ka form `{"error": "…"}` hai, words aapke. Server `process.env.PORT` par sunta hai; `express` aur `zod` use kar sakte ho.
