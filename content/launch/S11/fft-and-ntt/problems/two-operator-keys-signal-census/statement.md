At a telegraph office there are `n` operators. Operator `i` has a key `a[i]`, a number from `0` to `P−1`, where `P` is a **prime**. Several operators may have the same key.

When two different operators `i < j` send a message together, its **signal** is `(a[i] · a[j]) mod P`.

**For every signal `r = 0, 1, ..., P−1`, count the pairs `i < j` that make it.** A count can be large, so give each count modulo `998244353`.

Write the function `signalCounts(P, keys)` (in Python and C: `signal_counts`) that returns these `P` numbers in order.
