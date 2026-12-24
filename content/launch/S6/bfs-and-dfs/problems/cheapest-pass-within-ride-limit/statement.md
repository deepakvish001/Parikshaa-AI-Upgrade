A lake has `n` islands and `m` two-way ferries. Ferry `i` has a level `w[i]`. A boat pass of level `L` lets you use every ferry whose level is **at most** `L`, as often as you like.

Gopal must go from island `1` to island `n` using **at most** `k` rides. A higher level of pass costs more.

**Find the smallest level `L` with which he can do it.** If no pass is enough, the answer is `-1`.

Write the function `cheapestPass(n, u, v, w, k)` (in Python and C: `cheapest_pass`). Ferry `i` joins `u[i]` and `v[i]`.
