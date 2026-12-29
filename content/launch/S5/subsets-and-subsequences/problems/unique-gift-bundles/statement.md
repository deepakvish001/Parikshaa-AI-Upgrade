A shelf has `n` items, item `i` costing `a_i`; prices can **repeat**. A bundle uses each item **at most once** and totals **exactly** `k`. Two bundles are the **same** if they have the same list of prices: with `2 1 2`, both ways of picking 2 and 1 are the bundle `1 2`.

**Print every distinct bundle with total `k`, then the number of distinct bundles.**

- One bundle per line, prices in **increasing** order.
- Lines in **dictionary order**, comparing prices as numbers: `1 1 3` before `1 2 2`, `2 3` before `5`.
- If there is none, print only `0`.

Write a recursive function `buildBundles(a, start, left, cur, out)` (in Python and C: `build_bundles`) on the **sorted** prices:

- if `left = 0`, save `cur`;
- otherwise loop `i` from `start` to `n − 1` and try `a[i]` next. Skip `a[i]` when `i > start` and `a[i] = a[i − 1]`. Stop when `a[i] > left`.

There are at most 5000 bundles.
