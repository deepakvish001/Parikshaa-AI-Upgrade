A nursery has young plants and grown plants. It works by its own calendar. Every year has months `1` to `m`, and month `i` has a **cutting number** `c[i]`. Every `k`-th year (year `k`, `2k`, `3k`, ...) is a long year: it has one more month at its end, with cutting number `d`.

In a month with cutting number `x`, each grown plant gives `x` cuttings and stays. At the end of that month, the cuttings are the new young plants, and all the earlier young plants have become grown.

The nursery starts with `y` young and `g` grown plants at the start of month `1` of year `1`.

**Find the total number of plants after exactly `n` months, modulo `1000000007`.**

Write the function `plantsAfter(n, k, d, y, g, c)` (in Python and C: `plants_after`) that returns it.
