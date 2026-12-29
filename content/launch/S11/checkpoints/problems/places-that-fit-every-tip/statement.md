Count the crossings that fit all tips, and find the smallest numbered one.

- A town has `n` crossings joined by `n - 1` lanes, and every crossing can be reached from every other. Each lane takes one minute.
- There are `k` tips. Tip `i` says: from crossing `v[i]`, the shortest walk to the loot takes **exactly** `d[i]` minutes.
- A crossing fits only if it agrees with **every one** of the tips. Two tips may name the same crossing.

If no crossing fits, both numbers are `0`.

Write the function `fittingPlaces(n, a, b, v, d)` (in Python and C: `fitting_places`), where lane `j` joins `a[j]` and `b[j]`. **Return the count and the smallest crossing.**
