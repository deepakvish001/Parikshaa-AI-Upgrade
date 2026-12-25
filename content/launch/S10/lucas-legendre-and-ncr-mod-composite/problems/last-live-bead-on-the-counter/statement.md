A temple keeps count on a bead frame that works in base `b`: every rod holds a digit from `0` to `b − 1`. To record a number, the priest writes it in base `b`.

The number to record is `C(n, k)`, the number of ways to choose `k` things out of `n`. It often ends in many zeros.

**For each question, find how many zeros `C(n, k)` ends with in base `b`, and the last digit before those zeros.**

Write the function `lastBeads(b, queries)` (in Python and C: `last_beads`) that returns, for every pair `(n, k)`, the number of zeros `z` and the digit `d`. The base `b` is the same for all questions, and it need not be a prime.
