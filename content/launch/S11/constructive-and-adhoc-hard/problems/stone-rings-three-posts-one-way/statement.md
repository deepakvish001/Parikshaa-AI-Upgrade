An architect's model has three posts `A`, `B` and `C`, standing in a circle, and `n` stone rings of different sizes. Ring `1` is the smallest and ring `n` the largest. Every ring sits on some post, and on each post a larger ring is always below a smaller one.

In one **move** she lifts the top ring of a post and puts it on the **next post of the circle**: from `A` to `B`, from `B` to `C`, or from `C` to `A`. No other direction is allowed. A ring may never be put on a smaller ring.

The string `s` says where the rings are now: `s_i` is the post of ring `i`. The string `t` says where she wants them.

**Find the smallest number of moves that turns `s` into `t`.** The number can be huge, so print it modulo `1000000007`. It is always possible.

Write the function `ringMoves(s, t)` (in Python and C: `ring_moves`) that returns this remainder.
