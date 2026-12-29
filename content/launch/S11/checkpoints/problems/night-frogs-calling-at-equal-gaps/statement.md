For every question `(l, r)`, count the steady frog kinds that call at least once in hours `l` to `r`.

- In each of `n` hours one frog calls; its kind is `a[i]` in hour `i`.
- Only the hours `l` to `r` matter.
- A kind is **steady** there if the gaps between its calls, one after another, are all equal. Calls in hours `2, 5, 8` are steady; calls in hours `2, 5, 9` are not.
- A kind with only one or two calls in these hours is always steady.

Write the function `steadyCallers(a, queries)` (in Python and C: `steady_callers`). **Return one count for each question.**
