Parliament is voting on a motion. There are `n` parties. Party `i` has `w[i]` seats and votes as one block: all its seats say yes with probability `c[i]` percent, and otherwise all say no. Parties decide independently of each other. The motion passes if the seats that say yes are **at least `T`**.

A party **decides** the result if the motion passes when it votes yes and fails when it votes no, with all the other votes unchanged.

**For every party, find the probability that it decides the result.**

Print each probability modulo `998244353`: if it is the fraction `P/Q`, print `P · Q⁻¹ mod 998244353`, where `Q⁻¹` is the number with `Q · Q⁻¹ ≡ 1`. Here `Q` divides a power of `100`, so this number always exists.

Write the function `decideChances(T, w, c)` (in Python and C: `decide_chances`) that returns the `n` values in order.
