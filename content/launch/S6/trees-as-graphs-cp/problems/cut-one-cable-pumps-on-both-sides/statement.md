Cut one cable of a tree so that both parts have a pump room and their total loads are as close as possible.

- There are `n` joints and `n - 1` cables, numbered `1` to `n - 1` in input order.
- Joint `i` draws `load[i]` units. `pump[i]` is `1` if a pump room stands there, else `0`.
- Exactly one cable is removed, making two networks.
- A cut is **allowed only if each network has at least one pump room**.

**Return the cable to cut and the difference of the two total loads, with the difference as small as possible.** On a tie, take the smallest cable number. If no cut is allowed, the answer is `-1`.

Write the function `bestCut(n, load, pump, u, v)` (in Python and C: `best_cut`) that returns the cable number and the difference.
