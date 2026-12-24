A trek region has `n` camps joined as a tree. Camp `1` is the base. Every other camp `i` has a path of length `w[i]` to its parent camp `p[i]`, and `p[i] < i`. Camp `i` gives `v[i]` points.

You start at the base and visit **exactly `k` different camps** (the base counts). You walk only on the paths, you may walk a path again, and **you may stop at any camp**. Points of a camp are counted once. Every camp you pass through counts among the `k`.

**Find the largest value of points minus total distance walked.**

Write the function `bestTrek(k, v, p, w)` (in Python and C: `best_trek`).
