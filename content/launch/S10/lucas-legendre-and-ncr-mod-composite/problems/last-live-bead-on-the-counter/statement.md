For each `(n, k)`, find how many zeros `C(n, k)` ends with in base `b`, and the digit just before them.

`C(n, k)` is the number of ways to choose `k` things out of `n`. It is written in base `b`, where each digit is from `0` to `b − 1`.

**For every pair, return the number of zeros `z` and the digit `d`.** The base `b` is the same for all questions, and it need not be a prime.

Write the function `lastBeads(b, queries)` (in Python and C: `last_beads`).
