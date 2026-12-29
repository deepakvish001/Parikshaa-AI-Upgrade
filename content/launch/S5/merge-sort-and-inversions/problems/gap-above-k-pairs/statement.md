You are given `n` heights `a[1], a[2], ..., a[n]`, which can be negative. A pair of posts `i < j` is a **drop pair** if

`a[i] − a[j] > k`

**Count the drop pairs** (`0` if there are none). The limit `k` can be negative: with `k = −1` the rule is `a[i] − a[j] ≥ 0`, so equal heights count too.

With `n = 2 · 10^5` there are about `2 · 10^10` pairs, too many to check one by one. This is an inversion count with a shift, and merge sort does it:

- `sortCount(a, lo, hi, k)` (in Python `sort_count(a, tmp, lo, hi, k)`, in C `sort_count`) sorts `a[lo..hi]` with merge sort and returns the number of drop pairs inside it.
- `countDropPairs(a, k)` (in Python and C: `count_drop_pairs`) returns `sortCount(a, 0, n − 1, k)`.

`a[j] + k` can reach `3 · 10^9`, past `2147483647`, and the answer can pass `2 · 10^10`: use 64-bit numbers (`long long` in C++ and C, `long` in Java).
