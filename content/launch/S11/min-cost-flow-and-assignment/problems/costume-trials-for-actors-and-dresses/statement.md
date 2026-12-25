A costume room has `m` dresses, and the troupe has `n` actors. Trying dress `j` on actor `i` takes `w[i][j]` minutes of the tailor's time. The same actor and dress are never tried twice.

The director gives two rules:

- actor `i` must try **at least** `a[i]` different dresses;
- dress `j` must be tried by **at least** `b[j]` different actors.

**Find the smallest total number of minutes that satisfies both rules.** If they cannot be satisfied, the answer is `-1`.

Write the function `cheapestTrials(n, m, a, b, w)` (in Python and C: `cheapest_trials`) that returns this total.
