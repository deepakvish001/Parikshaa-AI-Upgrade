A clockmaker's dial has `p` marks, numbered `0` to `p − 1`, where `p` is a prime. A wall has pegs numbered `0` to `n`. When you hang the hand on peg `k`, it points at mark `C(n, k) mod p`. Here `C(n, k)` is the number of ways to choose `k` things out of `n`.

A peg is **usable** if the hand does not point at mark `0`. Your ladder reaches only pegs numbered `K` or less.

**Find the largest usable peg `k ≤ K`, and the mark it points at.**

Write the function `lastPeg(n, K)` (in Python and C: `last_peg`) that returns `k` and the mark. The prime `p` is the same for all test cases.
