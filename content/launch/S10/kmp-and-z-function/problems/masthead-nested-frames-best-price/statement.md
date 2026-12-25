A printer sells decorated mastheads. The masthead is a word `s` of length `n`. An **opening** of length `L` is its first `L` letters. Every length from 1 to `n` has a price `v[L]`. A price can be negative, when the printer gives money back.

A customer picks some lengths `L1 < L2 < ... < Lk` and gets a frame for each. The rules:

- The last length is `n`: the whole masthead is always framed.
- Each smaller opening appears **both at the start and at the end** of the next one.
- The two copies must not overlap: `2 · Li ≤ L(i+1)`.

**Find the largest total price of the chosen lengths.**

Write the function `bestPrice(s, v)` (in Python and C: `best_price`) that returns it.
