A truck's insurance covers at most `W` paise. There are `n` consignments, the `i`-th worth `a_i`; each goes whole or not at all.

**Print the largest total value of a set of consignments that is at most `W`** (`0` if every one is worth more).

One consignment can be worth `10^12` paise (1000 crore rupees) and totals reach `3.6 · 10^13`: use 64-bit integers. With `n` up to 36, all `2^n` sets is far too slow. Write:

- `listSums(w, i, end, s, out)` (in Python and C: `list_sums`): a pick / not-pick recursion over `w[i..end − 1]` that adds every choice's sum to `out`; base case `i = end`.
- `bestLoad(w, W)` (in Python and C: `best_load`): split into the first `n / 2` (rounded down) and the rest, list both halves' sums, sort the second, and for each first-half sum `x ≤ W` binary search the largest second-half sum `y` with `x + y ≤ W`. Return the best `x + y`.
