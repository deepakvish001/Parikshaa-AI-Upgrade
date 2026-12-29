A train has `n` coaches with rake numbers `c[0]`, `c[1]`, ..., `c[n-1]`, from the engine backwards. A pair of coaches is **out of order** when `i < j` and `c[i] > c[j]`. Equal numbers are **not out of order**. **Print how many pairs are out of order** (the **inversion count**).

A train of `7 · 10^4` coaches can have about `2.4 · 10^9` such pairs, more than `2^31 - 1 = 2147483647`: use a 64-bit integer (`long long` in C++ and C, `long` in Java). Checking every pair is too slow.

Write a recursive function `countInversions(a, tmp, lo, hi)` (in Python and C: `count_inversions`) that sorts `a[lo..hi]` with merge sort and returns the out-of-order pairs inside it, counting pairs across the two halves while it merges. Make the buffer `tmp` once, of size `n`.
