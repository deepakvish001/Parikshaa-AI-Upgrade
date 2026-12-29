Find the cable whose cut loses the most calls.

- `n` towers are joined by `m` two-way cables, numbered `1` to `m`. Every tower can reach every other. Two towers may have more than one cable.
- `k` calls are made every day. Call `j` goes from tower `a[j]` to tower `b[j]` along any route.
- If one cable is cut, a call is **lost** when no route is left between its two towers.

**Print the number of the cable that loses the most calls, and how many calls are lost.** On a tie take the smallest number. If no single cut loses any call, print `0 0`.

Write the function `weakestCable(n, cables, calls)` (in Python and C: `weakest_cable`) that returns the two numbers.
