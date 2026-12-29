Count the winning first cuts in a tree cutting game.

- A creeper is a tree of `n` joints. Joint `1` is in the ground; joint `i > 1` has a parent `p[i] < i`, joined by one stem.
- Two players take turns. A turn snips the stem between a joint `v > 1` and its parent. Joint `v` and **everything growing from it** fall off.
- The player with no stem to snip loses. Both play as well as possible.

A first snip, named by `v`, is **winning** if the first player is then sure to win.

**Count the winning first snips and find the smallest joint among them.** If there is none, both answers are `0`.

Write the function `winningSnips(n, p)` (in Python and C: `winning_snips`).
