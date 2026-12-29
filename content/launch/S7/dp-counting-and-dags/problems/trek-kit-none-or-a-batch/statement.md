Count the loads of gear that weigh exactly `w` units, modulo `1000000007`.

- There are `n` kinds. One piece of kind `i` weighs `s[i]` units.
- For each kind, take **none**, or **at least `lo[i]` and at most `hi[i]` pieces**. Pieces of one kind are alike.
- A **load** says how many pieces of each kind are taken.

**Return the number of loads modulo `1000000007`.**

Write the function `countLoads(w, s, lo, hi)` (in Python and C: `count_loads`) that returns this count.
