A mobile game runs a weekend event with `n` missions. You have `T` minutes in all. Each mission can be finished in two ways:

- **quick clear**: takes `a` minutes and gives `p` points,
- **full clear**: takes `b` minutes and gives `q` points.

Here `a < b` and `p < q`. For each mission you pick **at most one** of the two ways, or you skip it. The full clear is not added on top of the quick one. The order of missions does not matter.

**Find the largest total points you can get within `T` minutes.** Write the function `bestScore(T, a, p, b, q)` (in Python and C: `best_score`).
