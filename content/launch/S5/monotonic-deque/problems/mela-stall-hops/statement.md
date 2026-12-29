`n` stalls stand in a row, numbered `1` to `n`, and stall `i` has a **joy** score `a[i]`, which can be negative. Choose stalls `i1 < i2 < ... < im` to visit, at least one:

- two visited stalls next in your list can be at most `k` apart: `i(s+1) − i(s) ≤ k`;
- walking costs `c` joy per stall of distance from the first visited stall to the last: `c · (im − i1)` in all.

The **total joy** is `a[i1] + a[i2] + ... + a[im] − c · (im − i1)`. You may start and stop at any stall.

**Print the largest total joy of any walk.** If every walk loses joy, print the best of them anyway.

Write the function `bestWalk(a, k, c)` (in Python and C: `best_walk`) that returns this number. Scanning all `k` earlier stalls for every stall is too slow when `n` and `k` are near `10^5`. Totals can reach `10^10`, so use 64-bit integers.
