The school canteen is run by the students of class 11. For `n` days in a row, Meera writes down the canteen's profit for each day in rupees: `a[1], a[2], ..., a[n]`. A day with a loss gets a negative number.

A **stretch** is one or more days in a row, from day `l` to day `r` (`1 ≤ l ≤ r ≤ n`). Its total is `a[l] + a[l + 1] + ... + a[r]`. The principal calls a stretch **steady** if its total is at least `L` and at most `R` (both ends included).

**Count the steady stretches.** If no stretch is steady, print `0`.

There are `n(n + 1) / 2` stretches, about `2 · 10^10` when `n = 2 · 10^5`, so you cannot try them one by one. Use prefix sums and merge sort:

- Let `p[0] = 0` and `p[r] = a[1] + ... + a[r]`. The stretch `l..r` has the total `p[r] − p[l − 1]`. So the answer is the number of pairs of positions `i < j` in `p` with `L ≤ p[j] − p[i] ≤ R`.
- Write `sortCount(p, lo, hi, L, R)` (in Python `sort_count(p, tmp, lo, hi, L, R)`, in C `sort_count`). It sorts `p[lo..hi]` with merge sort and returns the number of such pairs inside `p[lo..hi]`.
- Write `countRangeSums(a, L, R)` (in Python and C: `count_range_sums`). It builds `p` and returns `sortCount(p, 0, n, L, R)`.

The prefix sums can reach `2 · 10^14` and the answer can pass `2 · 10^10`: use 64-bit numbers (`long long` in C++ and C, `long` in Java).
