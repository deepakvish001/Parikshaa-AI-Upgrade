**Saari `n` beads ek hi jar me aane tak ke expected moves batao, modulo `998244353`.** `m` jars hain; jar `j` me `b[j]` beads, kul `n`.

Har second ek arm ek move karti hai:

- `n` beads me se ek uthati hai, har ek ki probability `1/n`, aur
- use jar `j` me `w[j] / (w[1] + ... + w[m])` probability se daalti hai, pehle se independent. Ye wahi jar bhi ho sakta hai.

**Saari `n` beads ek jar me** aate hi arm ruk jaati hai, jar koi bhi ho.

Expected value `X/Y` (lowest terms) ke liye `X · Y^(-1) mod 998244353` print karo, jahan `Y^(-1)`, `Y` ka inverse modulo `998244353` hai. Saare tests me ye hota hai.

`expectedMoves(width, beads)` likho (Python aur C me: `expected_moves`) jo ye number lautaye.
