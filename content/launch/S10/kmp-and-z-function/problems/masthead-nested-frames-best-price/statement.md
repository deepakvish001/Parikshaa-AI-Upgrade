Choose prefix lengths of a word, each nested in the next, so that their total price is largest.

The word is `s`, of length `n`. An **opening** of length `L` is its first `L` letters. Every length from 1 to `n` has a price `v[L]`, which can be negative.

You pick lengths `L1 < L2 < ... < Lk` with these rules:

- The last length is `n`: the whole word is always picked.
- Each smaller opening appears **both at the start and at the end** of the next one.
- The two copies must not overlap: `2 · Li ≤ L(i+1)`.

**Return the largest total price of the chosen lengths.**

Write the function `bestPrice(s, v)` (in Python and C: `best_price`).
