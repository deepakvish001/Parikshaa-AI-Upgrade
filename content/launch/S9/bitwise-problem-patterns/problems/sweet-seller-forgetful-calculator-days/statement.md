**Count the trusted stretches.** A stretch is one or more days in a row, and it is **trusted** if `sum - XOR ≤ k`.

- The sales of `n` days are `a[1], a[2], ..., a[n]`.
- `sum` is the ordinary sum over the days of the stretch.
- `XOR` is the **bitwise XOR** of the same numbers.
- Stretches with different first or last days are different, even if they hold the same numbers.

Write the function `trustedStretches(n, k, a)` (in Python and C: `trusted_stretches`) that returns the count.
