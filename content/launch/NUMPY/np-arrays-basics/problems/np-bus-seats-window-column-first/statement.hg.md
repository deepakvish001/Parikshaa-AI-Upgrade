Ek bus mein har row mein `w` seats hain. Booking system ticket numbers ki ek seedhi list deta hai: pehle row 1 ki `w` seats left se right, phir row 2, aur aise hi aage. Checker ko ulta chahiye: **pehle column 1 ki saari seats aage se peeche, phir column 2**, aur aise hi aage.

**`seat_columns(seats, w)` likho.** `seats` dtype `int64` ka 1-D array hai jiski length `w` ka multiple hai. Ek tuple `(table, walk)` return karo:

- `table`: `w` rows wala 2-D array; row `i` mein bus ka column `i` hai, aage se peeche;
- `walk`: 1-D array jismein `table` ki rows ek ke baad ek hain.

`seats` ko mat badlo. Function ke aas paas ka program cases padhta hai aur results print karta hai.
