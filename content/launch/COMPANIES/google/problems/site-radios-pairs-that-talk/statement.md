There are `n` radios along a straight road. Radio `i` is at position `x[i]` metres and has reach `r[i]` metres. **Count the pairs of radios that can talk.** Each pair is counted once.

Two radios can **talk** if `g = |x[i] − x[j]|` satisfies all of these:

- `g ≤ r[i]` and `g ≤ r[j]`: each one reaches the other;
- `g ≥ d`: radios closer than `d` metres jam each other.

Several radios may be at the same position, and the list is in no special order.

Write the function `countPairs(n, d, x, r)` (in Python and C: `count_pairs`) that returns the number.
