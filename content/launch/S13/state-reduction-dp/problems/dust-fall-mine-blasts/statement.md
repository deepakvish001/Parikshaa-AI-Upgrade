**Find the largest total coal of a set of chambers that can all be blasted.** `n` chambers form a tree: chamber `1` is at the top, and every other `i` hangs one step below `up[i]`. A chamber is **below** `v` if reachable from `v` going only down.

Blasting `v` gives `coal[v]` tonnes. Its dust falls: every chamber below `v` at most `dust[v]` steps lower cannot be blasted in this plan, in any order. Dust never goes up or into another branch. `dust[v] = 0` harms nothing.

Each chamber is blasted at most once, and no chosen chamber lies in another's dust.

Write `bestBlasts(n, up, coal, dust)` (in Python and C: `best_blasts`) that returns this total.
