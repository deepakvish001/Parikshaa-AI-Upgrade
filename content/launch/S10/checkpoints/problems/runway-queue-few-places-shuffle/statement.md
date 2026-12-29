Reorder planes slightly so that the last take-off is as early as possible.

- `n` planes are numbered `1` to `n` in queue order. Plane `i` is ready from minute `r_i` and has type `t_i` (`1` to `c`).
- After a type `x` plane, the next, of type `y`, can take off only `sep[x][y]` minutes later or more. Only the plane just before matters.
- A plane cannot take off before it is ready. The first can take off when ready.
- Plane `i` may move **at most `a` places earlier and `b` later**: if it takes off `p`-th, `i - a ≤ p ≤ i + b`.

**Find the smallest possible minute of the last take-off.** Take-off takes no time.

Write the function `lastTakeoff(a, b, sep, ready, type)` (in Python and C: `last_takeoff`) that returns this minute.
