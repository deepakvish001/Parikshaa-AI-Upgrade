A mine has `n` caves and `m` tunnels. Tunnel `i` joins the caves `a[i]` and `b[i]` and can be used in both directions. Two tunnels may join the same two caves.

Each night a repair team closes a **run** of tunnels: it chooses two numbers `l` and `r` with `1 ≤ l ≤ r ≤ m` and closes the tunnels `l, l+1, ..., r`. All other tunnels stay open. In the morning the closed tunnels are open again.

While the run is closed, the caves fall into **groups**: two caves are in the same group if there is a way between them through open tunnels. A cave without any open tunnel is a group of its own. The night guard can watch at most `k` groups, so a run is **safe** if there are at most `k` groups while it is closed.

**Count the safe runs `(l, r)`.** If there are more than `k` groups even when all tunnels are open, the answer is `0`.

Write the function `countRuns(n, k, tunnels)` (in Python and C: `count_runs`) that returns this number.
