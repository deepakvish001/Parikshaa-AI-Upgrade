Find the most pairs that can be made by taking one crate from each of two neighbouring stalls.

`n` stalls stand in a ring: stall `i` is next to stall `i + 1`, and stall `n` is next to stall `1`. Stall `i` has `a[i]` crates.

Such a pair is a **combo**. Every crate can be used in at most one combo. Any two neighbours may make as many combos as their crates allow.

**Return the largest total number of combos.**

Write the function `mostCombos(a)` (in Python and C: `most_combos`).
