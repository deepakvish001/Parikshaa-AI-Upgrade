Count the winning first moves in a square cutting game on `n` rectangles.

- Plot `i` is `a[i]` by `b[i]` metres. Two players take turns.
- A turn picks a plot with both sides above 0. Let `s` be its shorter side. The player cuts off `c` squares of side `s` in a row along the longer side, with `1 ≤ c ≤ k`, as long as they fit. The longer side shrinks by `c·s`.
- In a square plot, `c = 1` and nothing is left.
- A player who cannot cut loses. Both play as well as possible.

**A first move is a pair (plot, `c`). Count the winning first moves, and give the one with the smallest plot number.** Every plot has at most one winning `c`.

Write the function `winningCuts(n, k, a, b)` (in Python and C: `winning_cuts`).
