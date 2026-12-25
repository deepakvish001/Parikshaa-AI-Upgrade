The night zoo has a frog house. In each of `n` hours, one frog calls, and a recorder writes down its kind: `a[i]` in hour `i`.

A keeper looks only at the hours `l` to `r`. A kind that calls in these hours is **steady** if the gaps between its calls, one after another, are all equal. For example, calls in hours `2, 5, 8` are steady, and calls in hours `2, 5, 9` are not. A kind with only one or two calls in these hours is always steady. Calls outside the hours `l` to `r` do not matter.

**For every question `(l, r)`, count the steady kinds that call at least once in hours `l` to `r`.**

Write the function `steadyCallers(a, queries)` (in Python and C: `steady_callers`) that returns one count for each question.
