A mine has `n` caves. Cave `1` is at the mouth, and every other cave `i` was dug from an older cave `p_i`. The tunnel between `i` and `p_i` is `w_i` metres long at the start. So there is exactly one route between any two caves.

At the start the mine is empty. Then `q` things happen, one after another:

- `1 v x`: if `x` is above 0, `x` more miners come to cave `v`. If `x` is below 0, `-x` miners of cave `v` go home. There are always enough miners in `v` for this.
- `2 v y`: after new digging or a rockfall, the tunnel between cave `v` and `p_v` is now exactly `y` metres long. Here `v` is never `1`.
- `3 v`: a safety talk is planned in cave `v`. Every miner in the mine would walk from his cave to `v` by the only route, with the tunnels as long as they are now.

**For every line of kind `3`, find the sum of the metres walked by all miners.** It is only a plan: nobody really moves.

Write the function `totalWalk(n, p, w, ops)` (in Python and C: `total_walk`) that returns the answers in order.
