You are given `n` daily profits `a[1], a[2], ..., a[n]`, which can be negative. A **stretch** is days `l` to `r` in a row (`1 ≤ l ≤ r ≤ n`), with total `a[l] + a[l + 1] + ... + a[r]`. It is **steady** if the total is at least `L` and at most `R`. **Count the steady stretches** (`0` if none).

There are `n(n + 1) / 2` stretches, about `2 · 10^10` when `n = 2 · 10^5`, too many to try one by one. Use prefix sums and merge sort:

- Let `p[0] = 0` and `p[r] = a[1] + ... + a[r]`. The stretch `l..r` has the total `p[r] − p[l − 1]`. So count pairs `i < j` in `p` with `L ≤ p[j] − p[i] ≤ R`.
- `sortCount(p, lo, hi, L, R)` (in Python `sort_count(p, tmp, lo, hi, L, R)`, in C `sort_count`) sorts `p[lo..hi]` with merge sort and returns the number of such pairs inside it.
- `countRangeSums(a, L, R)` (in Python and C: `count_range_sums`) builds `p` and returns `sortCount(p, 0, n, L, R)`.

Prefix sums can reach `2 · 10^14` and the answer can pass `2 · 10^10`: use 64-bit numbers (`long long` in C++ and C, `long` in Java).
