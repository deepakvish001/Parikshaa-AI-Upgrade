All numbers are **modulo** `p = 998244353`. A list `c` is given where, for every `k < n`, `c[k] = a[0]·a[k] + a[1]·a[k-1] + … + a[k]·a[0]` modulo `p`, for an unknown list `a`.

**Find a list `a[0..n-1]`, each value from `0` to `p-1`, that gives exactly this list `c`.** If many do, take the lexicographically smallest: the smallest `a[0]`, then among those the smallest `a[1]`, and so on. If none does, say so.

Write the function `recoverShelf(c)` (in Python: `recover_shelf`) that returns the list `a`, or an empty list when none exists. In C it is `recover_shelf(n, c, a)`: fill `a` and return `1`, or return `0`.
