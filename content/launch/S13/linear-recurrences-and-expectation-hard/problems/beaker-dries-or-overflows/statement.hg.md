**Drops ki `q` starting ginti me se har ek ke liye beaker ke khaali hone ya chhalakne tak ke expected minutes batao, modulo `998244353`.**

Har minute theek ek baat hoti hai, pehle se independent. Maano `W = w[0] + w[1] + ... + w[k]`.

- `w[0] / W` probability se beaker me 1 drop kam hoti hai.
- `w[j] / W` probability se `j` drops badhti hain (`j = 1, 2, ..., k`).

Beaker **khaali** hote hi ya usme **`N` ya zyada drops** hote hi khatam.

Expected value `X/Y` (lowest terms) ke liye `X · Y^(-1) mod 998244353` print karo, jahan `Y^(-1)`, `Y` ka inverse modulo `998244353` hai. Saare tests me ye hota hai.

`expectedMinutes(N, w, starts)` likho (Python aur C me: `expected_minutes`) jo jawab lautaye.
