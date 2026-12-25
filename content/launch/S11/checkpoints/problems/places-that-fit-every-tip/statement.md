A gang hid its loot at one crossing of an old town. The town has `n` crossings joined by `n - 1` lanes, and every crossing can be reached from every other. Each lane takes one minute to walk.

The police have `k` tips. Tip `i` comes from an informer: "from crossing `v[i]`, the shortest walk to the loot takes **exactly** `d[i]` minutes". The loot must be at a crossing that fits **every one** of the tips. Two tips may name the same crossing.

**Count the crossings that fit all tips, and find the smallest numbered one.** If no crossing fits, both numbers are `0`: some informer has lied.

Write the function `fittingPlaces(n, a, b, v, d)` (in Python and C: `fitting_places`), where lane `j` joins `a[j]` and `b[j]`. It returns the count and the smallest crossing.
