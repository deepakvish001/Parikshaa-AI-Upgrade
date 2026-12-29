A pattern of heights is built by one rule:

- `R(1)` is `[1]`;
- `R(k)` is `R(k - 1)`, then one mark of height `k`, then `R(k - 1)` again.

So `R(2) = [1, 2, 1]`, `R(3) = [1, 2, 1, 3, 1, 2, 1]` and `R(4) = [1, 2, 1, 3, 1, 2, 1, 4, 1, 2, 1, 3, 1, 2, 1]`. `R(k)` has `2^k - 1` marks, and `k` is in the middle, at position `2^(k - 1)`.

**For each of `t` questions `k p`, print the height at position `p` (from 1) of `R(k)`.**

Write a recursive function `markAt(k, p)` (in Python and C: `mark_at`). `R(60)` has more than `10^18` marks, so you cannot build it: the middle of `R(k)` is `k`, and every other position is in one of the two copies of `R(k - 1)`.

`p` can be close to `2^60`: use a 64-bit number (`long long` in C++ and C, `long` in Java), and build `2^(k - 1)` in 64 bits (`1LL << (k - 1)`, `1L << (k - 1)`).
