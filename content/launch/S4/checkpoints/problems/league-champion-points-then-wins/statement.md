In a badminton league, `n` teams play each other once. The results are in an `n × n` table. Character `j` of row `i` tells how team `i` did against team `j`: `W` for a win, `L` for a loss, `D` for a draw. A team does not play itself, so that place holds `.`.

A win gives `3` points, a draw gives `1` point and a loss gives `0`.

**Find the champion and its points.** The champion has the most points. If several teams have the most points, the one with more wins is ahead. If they still tie, the one with the smaller number is champion.

Write the function `champion(n, grid)` that returns the team number (from `1` to `n`) and its points.
