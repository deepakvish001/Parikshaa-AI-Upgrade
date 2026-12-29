Find the smallest meter value to start from so that it ends at `g` or more after screening a range of bags.

- A meter shows values from `0` to `H` only. There are `n` bags; bag `i` has score `d[i]`.
- Screening bag `i` takes the meter from `v` to `v + d[i]`, but **it stops at the ends**: below `0` becomes `0`, above `H` becomes `H`.

Handle `q` operations in order:

- `1 i v`: bag `i`'s score becomes `v`.
- `2 l r g`: bags `l, l+1, ..., r` are screened in order and the end value must be **at least `g`**. **What is the smallest start from `0` to `H`?** If none, answer `-1`. Scores do not change.

Write the function `smallestStarts(n, H, d, ops)` (in Python and C: `smallest_starts`) that returns the answers to the type 2 operations.
