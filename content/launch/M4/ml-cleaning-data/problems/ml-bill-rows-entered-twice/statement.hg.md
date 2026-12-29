Bill entries ki table se dobara aayi rows hatao, har row ki pehli copy rakho.

**`keep_first(rows)` likho.** `rows` ek 2-D `int64` array hai jisme `n` rows aur `c` columns hain. Har row ek bill entry hai (bill number, item code, pieces wagairah).

- Do rows tabhi **same** hain jab wo **har** column mein barabar hon.
- `rows[i]` row `i` hai, aur `rows[[0, 2]]` row 0 aur 2 ko isi kram mein chunta hai. Poori rows chunne ka ye tareeka yahan nayi cheez hai.

**Ek 2-D array return karo** jisme columns wahi hon aur har alag row ek hi baar aaye. Uski pehli copy rehti hai aur baad ki saari copies hat jaati hain. Bachi rows apne purane kram mein rehti hain. `rows` ko mat badalna.
