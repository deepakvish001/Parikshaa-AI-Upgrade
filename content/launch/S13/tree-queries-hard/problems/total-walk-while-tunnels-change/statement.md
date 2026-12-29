For every query cave `v`, find the total metres all miners would walk to reach `v`, while miners and tunnel lengths change.

- There are `n` caves. Cave `1` is at the mouth, and every other cave `i` was dug from an older cave `p_i`, so there is exactly one route between any two caves.
- The tunnel between `i` and `p_i` is `w_i` metres long at the start. At the start the mine is empty.

Then `q` things happen:

- `1 v x`: if `x` is above 0, `x` more miners come to cave `v`. If `x` is below 0, `-x` miners of cave `v` go home. There are always enough miners in `v` for this.
- `2 v y`: the tunnel between cave `v` and `p_v` is now exactly `y` metres long. `v` is never `1`.
- `3 v`: every miner would walk from their cave to `v` by the only route, with the tunnel lengths as they are now.

**For every line of kind `3`, return the sum of the metres walked by all miners.** It is only a plan: nobody moves.

Write `totalWalk(n, p, w, ops)` (in Python and C: `total_walk`) that returns the answers in order.
