Walk on a tree from the root, visit exactly `k` different camps, and get the largest points minus distance.

There are `n` camps joined as a tree, and camp `1` is the base. Every other camp `i` has a path of length `w[i]` to its parent camp `p[i]`, with `p[i] < i`. Camp `i` gives `v[i]` points.

- You start at the base and visit **exactly `k` different camps** (the base counts). Every camp you pass through counts.
- You walk only on the paths, may walk a path again, and **may stop at any camp**.
- Points of a camp are counted once.

**Return the largest value of points minus total distance walked.**

Write the function `bestTrek(k, v, p, w)` (in Python and C: `best_trek`).
