A sweet seller at a mela wrote down how many boxes he sold on each of `n` days: `a[1], a[2], ..., a[n]`.

His son adds a stretch of days with a toy calculator that forgets every carry, so it gives the **bitwise XOR** of the numbers. The seller adds the same days properly and gets their **sum**. He calls a stretch of one or more days in a row **trusted** if

`sum - XOR ≤ k`, where both are taken over the days of that stretch.

**Count the trusted stretches.** Stretches with different first or last days are different, even if they hold the same numbers.

Write the function `trustedStretches(n, k, a)` (in Python and C: `trusted_stretches`) that returns the count.
