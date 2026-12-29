`n` hamlets are joined by `m` two-way roads, and every hamlet can reach every other. Hamlet `i` has `a_i` potters and `b_i` clay pits. Two roads may join the same pair.

If one road washes away, a **lost pair** is one potter and one clay pit that can no longer reach each other.

**Find the largest number of lost pairs that one washed road can cause, and the number of that road.** Roads are numbered `1` to `m` in input order.

Write the function `worstRoad(n, potters, pits, roads)` (in Python and C: `worst_road`) that returns these two numbers.
