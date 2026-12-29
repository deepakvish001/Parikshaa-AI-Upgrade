Find the total number of plants after exactly `n` months.

There are young plants and grown plants. Every year has months `1` to `m`, and month `i` has a **cutting number** `c[i]`. Every `k`-th year (year `k`, `2k`, `3k`, ...) is a long year: it has one more month at its end, with cutting number `d`.

In a month with cutting number `x`, each grown plant gives `x` cuttings and stays. At the end of that month, the cuttings are the new young plants, and all the earlier young plants have become grown.

At the start of month `1` of year `1` there are `y` young and `g` grown plants.

**Return the total modulo `1000000007`.**

Write the function `plantsAfter(n, k, d, y, g, c)` (in Python and C: `plants_after`).
