Add up `f * f` over all allowed pass/fail strings of length `n`.

- A log is a string of `n` letters: `P` (passed) or `F` (failed).
- A log is **possible** only if it never has more than `k` `F` days in a row.
- The **pain** of a log is `f * f`, where `f` is the total number of `F` in it.

**Find the sum of the pain of all possible logs of length `n`, modulo `1000000007`.**

Write the function `releasePain(n, k)` (in Python and C: `release_pain`) that returns this sum.
