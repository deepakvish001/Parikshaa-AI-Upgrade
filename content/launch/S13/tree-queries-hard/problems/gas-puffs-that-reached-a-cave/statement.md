Count how many gas puffs, from all leaks so far, have reached cave `v` up to minute `t`.

- There are `n` caves. Cave `1` is at the mouth, and every other cave `i` was dug from an older cave `p_i`. There is exactly one route between any two caves.
- A puff needs exactly `w_i` minutes to pass the tunnel between `i` and `p_i`, in both directions.
- **A leak that opens at minute `t` sends one puff at each of the minutes `t + 1, t + 2, t + 3, ...`.** If it is sealed at minute `s`, its last puff goes out at minute `s`.
- A puff reaches its own cave at once. It spreads through all tunnels and reaches every other cave once, by the only route. Puffs already on the way still arrive after the leak is sealed.

You get `q` lines in time order:

- `1 t v`: at minute `t` a leak opens in cave `v`. No other leak is open in `v` then.
- `2 t v`: at minute `t` the open leak in cave `v` is sealed. The cave may leak again later.
- `3 t v`: how many puffs have reached cave `v` up to minute `t`, including those arriving exactly at minute `t`?

**Answer every line of kind `3`.**

Write `puffsArrived(n, p, w, ops)` (in Python and C: `puffs_arrived`) that returns the answers in order.
