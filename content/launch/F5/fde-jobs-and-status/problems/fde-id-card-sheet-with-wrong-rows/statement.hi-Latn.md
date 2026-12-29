**`server.js` me `POST /imports` poora karo**: CSV sheet ki har achhi row order bane, aur har kharab row apni galtiyon ke saath alag rakhi jaaye.

Ek coaching institute apne ID card photos Kiran Colour Lab se ek lambi sheet me order karta hai. Abhi ek galat size import ko beech me rok deta hai, aur koi bata nahi paata ki kaunsi rows chali gayi.

Body CSV hai, heading ke saath: `photo`, `size` aur `copies`, kisi bhi kram me. Doosre columns chhod do.

- Koi column nahi hai: `400`, `{"error": "Columns missing", "missing": ["copies"]}` (upar wale kram me), job nahi banta.
- Warna, turant: `202`, `Location: /imports/1` aur job.

**`GET /imports/:id`** kabhi bhi job deta hai, anjaan job par `404`:

```json
{"id": 1, "state": "working", "rows": 4, "taken": 1, "refused": 1}
```

Rows ek-ek karke hoti hain, upar se. `state` ant me `done` hota hai. Khaali rows, sirf commas wali bhi, gini nahi jaati.

**Har row me ye sab jaancho**, isi kram me, `; ` se jodkar:

- `photo is empty`
- `size 5x9 is not ours` (hamare sizes `orders.js` ke `sizes` me hain)
- `copies must be 1 to 100`: digits me poora number

Inme se kuch na ho to `addOrder({ photo, size, copies })` call karo, `copies` number ban kar. Jo photo upload nahi hui uspar wo fail hota hai; tab galti uska `message` hai.

**`GET /imports/:id/refused.csv`** ab tak ki kharab rows deta hai, jinhe office theek karke dobara bhejta hai:

```
row,photo,size,copies,problem
3,IMG_2.jpg,5x9,0,size 5x9 is not ours; copies must be 1 to 100
```

`row` unki sheet wala number hai: heading row 1 hai, aur khaali rows ka bhi number hota hai. Jo row chhoti pad jaaye uske aakhri cells khaali hain.

`csv.js` me `parse(text)` hai, rows ki list, har row cells ki list (khaali row `[""]` hai), aur `line(cells)`. Aazmaane ke liye `POST /book/write` ko `{"orders": 2}` do, to `addOrder` do baar poora hota hai. Server `process.env.PORT` par sunta hai.
