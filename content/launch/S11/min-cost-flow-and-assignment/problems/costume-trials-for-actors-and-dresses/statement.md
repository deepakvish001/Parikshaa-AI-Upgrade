There are `n` actors and `m` dresses, and trying dress `j` on actor `i` takes `w[i][j]` minutes. **Find the smallest total number of minutes that satisfies both rules.** If they cannot be satisfied, the answer is `-1`.

- Actor `i` must try **at least** `a[i]` different dresses.
- Dress `j` must be tried by **at least** `b[j]` different actors.
- The same actor and dress are never tried twice.

Write the function `cheapestTrials(n, m, a, b, w)` (in Python and C: `cheapest_trials`) that returns this total.
