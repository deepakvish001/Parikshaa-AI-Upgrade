Kamla Didi cooks khichdi in the hostel mess. Her old notebook writes every recipe as cups of rice to cups of dal, like `6:4`. The new cooks find big numbers confusing, so she wants each ratio in its **lowest terms**: `6:4` and `3:2` give the same khichdi, and `3:2` is easier to read.

A ratio `a:b` is in lowest terms when no whole number bigger than 1 divides both sides.

You get `t` recipes. For each one, **print the same ratio `a:b` in lowest terms, as `p:q`.**

Write a function `gcdOf(a, b)` with Euclid's rule. Then divide **both** sides by `gcdOf(a, b)`.

Keep the order: rice first, then dal. If a ratio is already in lowest terms, print it as it is. If `a` and `b` are equal, the answer is `1:1`.
