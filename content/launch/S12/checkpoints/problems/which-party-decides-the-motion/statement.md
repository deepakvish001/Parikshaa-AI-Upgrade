**For every party, find the probability that it decides the result.**

- There are `n` parties. Party `i` has `w[i]` seats and votes as one block: all yes with probability `c[i]` percent, otherwise all no.
- Parties decide independently.
- The motion passes if the seats that say yes are **at least `T`**.
- A party **decides** the result if the motion passes when it votes yes and fails when it votes no, with all other votes unchanged.

Print each probability modulo `998244353`: if it is the fraction `P/Q`, print `P · Q⁻¹ mod 998244353`, where `Q⁻¹` is the number with `Q · Q⁻¹ ≡ 1`. Here `Q` divides a power of `100`, so this number always exists.

Write the function `decideChances(T, w, c)` (in Python and C: `decide_chances`) that returns the `n` values in order.
