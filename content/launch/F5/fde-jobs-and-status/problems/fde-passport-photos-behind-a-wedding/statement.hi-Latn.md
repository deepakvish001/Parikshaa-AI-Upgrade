Kiran Colour Lab ke paas 3 printers hain. Hamara server order ki har photo unhe ek saath bhej deta hai; Sunday ko 2,000 photos ki ek shaadi par printers ka dam ghut gaya aur sab ruk gaya. Phir technician ne ek order ke baad doosra order chhapwaya. Ab jise 4 passport photos chahiye wo shaadi ke peeche do ghante khada hai. **`server.js` ka wo hissa likho jo tay kare ki aage kya chhapega.**

- **Saare** jobs milakar, kisi bhi pal zyada se zyada `process.env.PRINTERS` photos printers par hain. Jab tak photos baaki hain, koi printer khaali nahi baithta.
- Printer khaali ho to agli photo us job ki hai jiski is pal **sabse kam photos printers par** hain; barabar ho to purane job ki. Job ke andar photos bheje hue kram me jaati hain. Jis job ke paas bhejne ko kuch nahi, use chhod do.
- `printers.js` ka `print(photo)` ek promise deta hai. Wo fail ho sakta hai (paper jam): photo `failed` me gini jaati hai, dobara nahi chhapti, aur uska printer khaali hai.

**`GET /jobs/:id`** (anjaan par `404`):

```json
{"id": 1, "state": "working", "printed": 5, "failed": 1, "total": 2000}
```

`state` pehli photo ke printer par jaane tak `waiting` hai, phir `working`, aur `done` jab har photo nikal chuki ho ya fail ho chuki ho.

**`POST /jobs`** `{"photos": ["a.jpg", "b.jpg"]}` (kabhi khaali nahi) ka jawab `202`, `Location: /jobs/1` aur job. Agar `process.env.MOST_JOBS` jobs abhi `done` nahi hue, to jawab `503`, header `Retry-After: 60` aur `{"error": "The lab is full"}`; na job banta hai, na id kharch hoti hai.

Aazmaane ke liye: `GET /printers` dikhata hai kaunsi photos printers par hain, `POST /printers/out` ko `{"photo": "a.jpg"}` do to wo khatam hoti hai, saath me `"jam": true` ho to fail. Server `process.env.PORT` par sunta hai.
