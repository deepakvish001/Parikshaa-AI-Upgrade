**Udaharan 4: n values me sabse badi.** Invariant hai "`best` ab tak padhi values me sabse badi hai". Koi value padhne se pehle "sabse badi" hoti hi nahi, isliye pehli value jaisi hai waisi li jaati hai (`i == 1`); uske baad koi value `best` ko tabhi badalti hai jab badi ho.

| i | x | baad me best | invariant |
|---|---|---|---|
| 1 | -3 | -3 | {-3} me sabse badi |
| 2 | 7 | 7 | {-3, 7} me sabse badi |
| 3 | 2 | 7 | {-3, 7, 2} me sabse badi |
| 4 | 7 | 7 | barabar, isliye nahi badli |
| 5 | -9 | 7 | saari 5 me sabse badi |

Yahan aam bug hai `best = 0` se shuru karna aur `i == 1` case chhodna. Saari values negative hon (`-5 -2 -8`) to wo version 0 chhaapta hai, jo values me se ek bhi nahi. Invariant row 1 se jhooth hai, aur trace use turant dikhata hai.
