Farida keeps a rain diary. On day `i` the rain was `a[i]` millimetres. A day is **wet** if `a[i]` is more than `0`.

A seed trial needs `k` days in a row. These `k` days are **good** if at least `w` of them are wet, and their total rain is at most `s` millimetres.

**Count the stretches of exactly `k` days in a row that are good.** Stretches that start on different days are counted separately, even if they overlap.

Write the function `goodStretches(n, k, w, s, a)` (in Python and C: `good_stretches`) that returns this count.
