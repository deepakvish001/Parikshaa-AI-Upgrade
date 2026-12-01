The railway is checking an old track before a new train starts running on it. At `n` marker posts along the track, in order, the engineers measure the height of the rail above a fixed reference level, in micrometres: `a[1], a[2], ..., a[n]`. A post below the reference level gets a negative number.

Engineer Farida looks at pairs of posts `i < j` (post `i` comes first). She calls the pair a **drop pair** if the first post is more than `k` higher than the second one:

`a[i] − a[j] > k`

The limit `k` can be negative. For example, with `k = −1` the rule is `a[i] − a[j] ≥ 0`: every pair where the later post is not higher counts, equal heights too.

**Count the drop pairs.** If there are none, print `0`.

There are about `2 · 10^10` pairs when `n = 2 · 10^5`, so you cannot check them one by one. This is an inversion count with a shift, and merge sort does it:

- Write `sortCount(a, lo, hi, k)` (in Python `sort_count(a, tmp, lo, hi, k)`, in C `sort_count`). It sorts `a[lo..hi]` with merge sort and returns the number of drop pairs inside `a[lo..hi]`.
- Write `countDropPairs(a, k)` (in Python and C: `count_drop_pairs`). It returns `sortCount(a, 0, n − 1, k)`.

Watch the sizes: `a[j] + k` can reach `3 · 10^9`, past `2147483647`, and the answer can pass `2 · 10^10`. Use 64-bit numbers (`long long` in C++ and C, `long` in Java).
