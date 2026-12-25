A ranger takes an old elephant along a jungle trail. The trail has `n` markers in a row, and marker `i` is at height `h[i]`. They start at marker `1` and walk to marker `n` in order.

Going down or walking flat is easy. Going up is not: every metre of climb costs the elephant one unit of effort.

Before the walk, the forest team may change the height of **at most one** marker, by digging or by piling up earth. The new height can be any whole number from `0` to `10^9`. The first and the last marker may be changed too.

**Find the smallest total effort the elephant can have after this.**

Write the function `minClimb(n, h)` (in Python and C: `min_climb`) that returns this effort.
