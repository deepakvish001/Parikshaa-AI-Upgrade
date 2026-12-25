A jasmine creeper is a tree of `n` joints. Joint `1` is in the ground, and joint `i > 1` grows from a parent `p[i] < i` by one stem.

Two gardeners take turns. On a turn a gardener snips one stem, the one between a joint `v > 1` and its parent. Joint `v` and **everything growing from it** fall off. The gardener who finds no stem to snip loses. Both play as well as possible.

A first snip, named by its joint `v`, is **winning** if the first gardener is then sure to win.

**Count the winning first snips and find the smallest joint among them.** If there is none, both answers are `0`.

Write the function `winningSnips(n, p)` (in Python and C: `winning_snips`).
