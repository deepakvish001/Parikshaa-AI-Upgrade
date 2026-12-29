**Har sawaal `a, b, c, w, v` ke liye line `a` ki wo trains gino jinse teeno trains poori ho sakein.** `k` lines ek platform par rukti hain; har line ke train minutes pata hain, sab `1` se `T` tak.

Team line `a` ki minute `x` wali train se utarti hai. Phir line `b` ki train minute `y` par chahiye, `x ≤ y ≤ x + w`, phir line `c` ki minute `z` par, `y ≤ z ≤ y + v`. In limits me `b` ya `c` ki trains chhodkar baad wali le sakte ho.

`a`, `b`, `c` me kuch same line ho sakti hain, aur ek train do baar bhi, kyunki `0` wait allowed hai.

`cleaningStarts(T, lines, questions)` likho (Python aur C me: `cleaning_starts`) jo `q` sawaalon ke jawab kram se lautaye.
