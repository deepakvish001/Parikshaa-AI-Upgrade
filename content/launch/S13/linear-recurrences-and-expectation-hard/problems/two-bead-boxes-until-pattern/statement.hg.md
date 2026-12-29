**Chaaha pattern aakhir me aane tak dhaage par beads ki expected ginti batao, modulo `998244353`.** `m` colours hain, `1` se `m`, aur do boxes `A` aur `B`, jinka colour mix kabhi nahi badalta.

Bead number 1 box `A` se, bead 2 box `B` se, bead 3 `A` se, aur aise hi. `A` ki bead ka colour `c` hone ki probability `a[c] / (a[1] + ... + a[m])`; `B` ki `b[c] / (b[1] + ... + b[m])`. Saare draws independent hain.

Machine tab rukti hai jab aakhri `n` beads, daalne ke kram me, theek `p[1], ..., p[n]` hon. Pattern kisi bhi box ki bead se shuru ho sakta hai.

Expected value `X/Y` (lowest terms) ke liye `X · Y^(-1) mod 998244353` print karo, jahan `Y^(-1)`, `Y` ka inverse modulo `998244353` hai. Saare tests me ye hota hai.

`expectedBeads(pattern, boxA, boxB)` likho (Python aur C me: `expected_beads`) jo ye number lautaye.
