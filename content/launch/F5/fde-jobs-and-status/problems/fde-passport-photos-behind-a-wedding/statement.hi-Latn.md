**`server.js` ka wo hissa likho jo tay kare ki agli photo kaunsi chhapegi**, taaki chhota order bade ke peeche na ruke.

Kiran Colour Lab ke paas 3 printers hain. 2,000 photos ki shaadi ek saath aayi aur wo jaam ho gaye. Phir orders ek-ek karke chhape, aur 4 passport photos wala aadmi do ghante ruka.

1. **Saare** jobs milakar, kisi bhi pal zyada se zyada `process.env.PRINTERS` photos printers par hain. Jab tak photos baaki hain, koi printer khaali nahi baithta.
2. Printer khaali ho to agli photo us job ki hai jiski is pal **sabse kam photos printers par** hain. Barabar ho to purane job ki.
3. Job ke andar photos bheje hue kram me jaati hain. Jiske paas kuch nahi bacha, use chhod do.
4. `printers.js` ka `print(photo)` ek promise deta hai. Wo fail ho to photo `failed` me gini jaati hai, dobara nahi chhapti, aur uska printer khaali hai.

**`GET /jobs/:id`** (anjaan par `404`):

```json
{"id": 1, "state": "working", "printed": 5, "failed": 1, "total": 2000}
```

`state` pehli photo ke printer par jaane tak `waiting` hai, phir `working`, aur `done` jab har photo nikal chuki ho ya fail ho chuki ho.

**`POST /jobs`** `{"photos": ["a.jpg", "b.jpg"]}` (kabhi khaali nahi) ka jawab `202`, `Location: /jobs/1` aur job. Agar `process.env.MOST_JOBS` jobs abhi `done` nahi hue: `503`, header `Retry-After: 60` aur `{"error": "The lab is full"}`; na job banta hai, na id kharch hoti hai.

Aazmaane ke liye: `GET /printers` printers par lagi photos dikhata hai. `POST /printers/out` ko `{"photo": "a.jpg"}` do to wo khatam hoti hai; saath me `"jam": true` ho to fail. Server `process.env.PORT` par sunta hai.
