At Itarsi junction, the yard master Kulkarni ji checks every train before it leaves. Each coach carries a rake number painted on its side. In a perfect train the rake numbers never go down from the engine to the guard's van. Coaches of one block can share the same number, and that is fine.

A train has `n` coaches with rake numbers `c[0]`, `c[1]`, ..., `c[n-1]`, from the engine backwards. Kulkarni ji calls a pair of coaches **out of order** when the coach nearer the engine has the bigger number: positions `i < j` with `c[i] > c[j]`. Two coaches with the **same number are not out of order**.

**Print how many pairs of coaches are out of order.**

This number is called the **inversion count**. A train of `7 · 10^4` coaches can have about `2.4 · 10^9` such pairs, which is more than `2^31 - 1 = 2147483647`. Use a 64-bit integer for the count (`long long` in C++ and C, `long` in Java).

Checking every pair is too slow for `7 · 10^4` coaches. Write a recursive function `countInversions(a, tmp, lo, hi)` (in Python and C: `count_inversions`) that sorts `a[lo..hi]` with merge sort and returns the out-of-order pairs inside it, counting the pairs across the two halves while it merges. Make the buffer `tmp` once, of size `n`.
