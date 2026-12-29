**Count the stretches of exactly `k` days in a row that are good.** Write the function `goodStretches(n, k, w, s, a)` (in Python and C: `good_stretches`) that returns this count.

On day `i` the rain was `a[i]` millimetres, and a day is **wet** if `a[i]` is more than `0`. `k` days in a row are **good** if at least `w` of them are wet and their total rain is at most `s` millimetres. Stretches that start on different days are counted separately, even if they overlap.
