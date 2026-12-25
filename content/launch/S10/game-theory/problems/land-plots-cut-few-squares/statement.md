Two cousins divide `n` rectangular land plots. Plot `i` is `a[i]` by `b[i]` metres.

They take turns. On a turn a cousin picks one plot with both sides above 0. Let `s` be its shorter side. The cousin cuts off `c` squares of side `s` in a row along the longer side, with `1 ≤ c ≤ k`, as long as they fit. The longer side shrinks by `c·s`. (In a square plot, `c = 1` and nothing is left.) A cousin who cannot cut loses. Both play as well as possible.

**A first move is a pair (plot, `c`). Count the winning first moves, and give the winning move with the smallest plot number.** Every plot has at most one winning value of `c`.

Write the function `winningCuts(n, k, a, b)` (in Python and C: `winning_cuts`).
