A coal mine has `n` chambers. Chamber `1` is at the top. Every other chamber `i` hangs directly below one chamber `up[i]`, exactly one step lower. A chamber is **below** `v` if you can reach it from `v` by going only down.

Blasting chamber `v` gives `coal[v]` tonnes. But its dust falls down: every chamber below `v` that is at most `dust[v]` steps lower than `v` fills with dust and cannot be blasted in this plan at all, in any order. Dust never goes up, and it never goes sideways into another branch. If `dust[v] = 0`, the blast harms no chamber.

Each chamber is blasted at most once. A chosen chamber must not lie in the dust of another chosen chamber.

**Find the largest total coal of a set of chambers that can all be blasted.**

Write the function `bestBlasts(n, up, coal, dust)` (in Python and C: `best_blasts`) that returns this total.
