A phone company has `n` towers joined by `m` cables, numbered `1` to `m`. A cable carries calls in both directions, and every tower can reach every other tower. Two towers may be joined by more than one cable.

Every day `k` calls are made. Call `j` goes from tower `a[j]` to tower `b[j]` along any route of cables. If one cable is cut, a call is **lost** when no route is left between its two towers.

**Find the cable whose cut loses the most calls.** Print its number and how many calls are lost. If several cables lose the most, take the smallest number. If no single cut loses any call, print `0 0`.

Write the function `weakestCable(n, cables, calls)` (in Python and C: `weakest_cable`) that returns the two numbers.
