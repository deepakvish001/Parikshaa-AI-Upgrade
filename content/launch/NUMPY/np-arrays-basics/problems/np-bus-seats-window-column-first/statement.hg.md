**`seat_columns(seats, w)` likho.** `seats` dtype `int64` ka 1-D array hai jiski length `w` ka multiple hai: pehle row 1 ki `w` seats left se right, phir row 2, aur aise hi aage. Ek tuple `(table, walk)` return karo:

- `table`: `w` rows wala 2-D array; row `i` me bus ka column `i`, aage se peeche;
- `walk`: 1-D array jisme `table` ki rows ek ke baad ek hain.

`seats` ko mat badlo. Function ke aas paas ka program cases padhta hai aur results print karta hai.
