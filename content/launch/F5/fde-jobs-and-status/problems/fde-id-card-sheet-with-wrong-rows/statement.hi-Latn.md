Ek coaching institute apne ID card photos Kiran Colour Lab se ek hi sheet me order karta hai, 900 rows ki. Abhi ek galat size import ko beech me rok deta hai, aur office bata nahi paata ki kaunsi rows chali gayi. **`server.js` me `POST /imports` poora karo**: kharab row alag rakhi aur batayi jaaye, har achhi row order ban jaaye.

Body CSV hai, heading ke saath: `photo`, `size` aur `copies`, kisi bhi kram me. Doosre columns ho sakte hain, unhe chhod do.

- Koi column nahi hai: `400`, `{"error": "Columns missing", "missing": ["copies"]}` (upar wale kram me), job nahi banta.
- Warna `202`, `Location: /imports/1` aur job, turant.

**`GET /imports/:id`** kabhi bhi job deta hai, anjaan job par `404`:

```json
{"id": 1, "state": "working", "rows": 4, "taken": 1, "refused": 1}
```

Rows ek-ek karke hoti hain, upar se. `state` ant me `done` hota hai. Khaali rows, jinme sirf commas hain wo bhi, gini nahi jaati.

**Row me kya galat hai**, sab kuch, isi kram me, `; ` se joda hua:

- `photo is empty`
- `size 5x9 is not ours` (hamare sizes `orders.js` ke `sizes` me hain)
- `copies must be 1 to 100`: digits me poora number
- inme se kuch nahi: `addOrder({ photo, size, copies })`, `copies` number ban kar. Jo photo upload nahi hui uspar wo fail hota hai; tab uska `message`.

**`GET /imports/:id/refused.csv`**: ab tak ki kharab rows ek sheet me, jise office theek karke dobara bhejta hai:

```
row,photo,size,copies,problem
3,IMG_2.jpg,5x9,0,size 5x9 is not ours; copies must be 1 to 100
```

`row` wahi number hai jo unhe apni sheet me dikhta hai: heading row 1 hai, aur khaali row ka bhi number hota hai. Jo row chhoti pad jaaye uske aakhri cells khaali hain.

`csv.js` me `parse(text)` hai, rows ki list, har row cells ki list (khaali row `[""]` hai), aur `line(cells)`. Aazmaane ke liye `POST /book/write` ko `{"orders": 2}` do, to `addOrder` do baar poora hota hai. Server `process.env.PORT` par sunta hai.
