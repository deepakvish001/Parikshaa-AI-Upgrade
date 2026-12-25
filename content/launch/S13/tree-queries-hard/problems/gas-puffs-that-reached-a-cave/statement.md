A coal mine has `n` caves. Cave `1` is at the mouth, and every other cave `i` was dug from an older cave `p_i`. A puff of gas needs exactly `w_i` minutes to pass the tunnel between `i` and `p_i`, in both directions. So there is exactly one route between any two caves.

Sometimes a cave starts to leak. **A leak that opens at minute `t` sends out one puff at each of the minutes `t + 1, t + 2, t + 3, ...`.** If it is sealed at minute `s`, its last puff goes out at minute `s`. A puff reaches its own cave at once. From there it spreads through all tunnels and reaches every other cave of the mine once, by the only route. Puffs that are already on their way still arrive after the leak is sealed.

You get `q` lines in the order of time:

- `1 t v`: at minute `t` a leak opens in cave `v`. At this moment no other leak is open in `v`.
- `2 t v`: at minute `t` the open leak in cave `v` is sealed. The same cave may leak again later.
- `3 t v`: how many puffs, from all leaks up to now, have reached cave `v` up to minute `t`, including the puffs that arrive exactly at minute `t`?

**Answer every line of kind `3`.**

Write the function `puffsArrived(n, p, w, ops)` (in Python and C: `puffs_arrived`) that returns the answers in order.
