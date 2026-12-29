**Find the smallest pass level `L` with which you can go from island `1` to island `n` using at most `k` rides.** If no level is enough, the answer is `-1`.

- There are `n` islands and `m` two-way ferries. Ferry `i` has a level `w[i]`.
- A boat pass of level `L` lets you use every ferry whose level is **at most** `L`, as often as you like.

Write `cheapestPass(n, u, v, w, k)` (in Python and C: `cheapest_pass`). Ferry `i` joins `u[i]` and `v[i]`.
