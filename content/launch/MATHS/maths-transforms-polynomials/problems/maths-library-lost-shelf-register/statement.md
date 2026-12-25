A library in Pune once had a register `a`: for every weight class `k` from `0` to `n-1`, the number `a[k]` of books of that class. The register is lost. All numbers were kept **modulo** `p = 998244353` (only the remainder after dividing by `p`).

One list survived. For every `k < n`, `c[k]` counts the ordered pairs (first book, second book) whose classes add up to `k`, that is, `c[k] = a[0]·a[k] + a[1]·a[k-1] + … + a[k]·a[0]` modulo `p`.

**Find a register `a[0..n-1]`, each value from `0` to `p-1`, that gives exactly this list `c`.** If many registers do, take the lexicographically smallest: the smallest `a[0]`, then among those the smallest `a[1]`, and so on. If no register does, say so.

Write the function `recoverShelf(c)` (in Python: `recover_shelf`) that returns the register, or an empty list when none exists. In C it is `recover_shelf(n, c, a)`: fill `a` and return `1`, or return `0`.
