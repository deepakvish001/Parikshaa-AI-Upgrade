Find the largest `k ≤ K` for which `C(n, k) mod p` is not zero, and that remainder.

`p` is a prime, and `C(n, k)` is the number of ways to choose `k` things out of `n`. A dial has `p` marks, `0` to `p − 1`. A wall has pegs `0` to `n`. On peg `k` a dial hand points at mark `C(n, k) mod p`.

A peg is **usable** if that mark is not `0`. Only pegs numbered `K` or less can be reached.

**Return the largest usable peg `k ≤ K` and the mark it points at.**

Write the function `lastPeg(n, K)` (in Python and C: `last_peg`). The prime `p` is the same for all test cases.
