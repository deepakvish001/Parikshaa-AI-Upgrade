`n` planes wait for one runway. They are numbered `1` to `n` in the order they queued. Plane `i` is ready from minute `r_i` and has a type `t_i` from `1` to `c`.

After a plane of type `x` takes off, the next plane, of type `y`, can take off only `sep[x][y]` minutes later or more. Only the plane just before matters. A plane also cannot take off before it is ready. The first plane can take off as soon as it is ready.

The tower may change the order, but only a little. Plane `i` may move **at most `a` places earlier and at most `b` places later**: if it takes off `p`-th, then `i - a ≤ p ≤ i + b`.

**Find the smallest possible minute of the last take-off.** A take-off itself takes no time, and the queue order itself is always allowed.

Write the function `lastTakeoff(a, b, sep, ready, type)` (in Python and C: `last_takeoff`) that returns this minute.
