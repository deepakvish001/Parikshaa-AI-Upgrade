`n × n` board par `n` queens rakhne ke tareeke gino jisme koi do ek-doosre par attack na karein.

Queen apni row, column aur dono diagonals ke har cell par attack karti hai. To har row me theek ek queen hai, aur board row `1`, row `2`, ... ki queens ke columns ki list hai; rows aur columns `1` se `n` tak numbered hain. Size `4` par 2 tareeke hain: `2 4 1 3` aur `3 1 4 2`.

**Har size ke liye tareekon ki ginti print karo. Phir in column lists ke dictionary order me pehla board print karo, ya koi tareeka na ho to `none`.**

Recursive `placeQueens(r, n, colOf, colUsed, d1, d2, first)` likho (Python aur C me: `place_queens`; exact parameters starter me). Code me rows aur columns `0` se shuru hote hain. Rows `0` se `r − 1` me queen hai, `colOf[i]` uska column. `colUsed[c]`, `d1[r + c]` aur `d2[r − c + n − 1]` attacks mark karte hain. Columns `c` left se right try karo, koi mark laga ho to **turant chhodo**, warna rakho, mark karo, row `r + 1` par recurse, unmark. Saari rows bharne par pehla board ho to uski copy rakho. Mile boards ki ginti lautao.
