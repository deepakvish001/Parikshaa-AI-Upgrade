**Find the champion and its points.** Write the function `champion(n, grid)` that returns the team number (from `1` to `n`) and its points.

`n` teams play each other once. Character `j` of row `i` of an `n × n` table tells how team `i` did against team `j`: `W` win, `L` loss, `D` draw. A team does not play itself, so that place holds `.`. A win gives `3` points, a draw `1` and a loss `0`. The champion has the most points. On equal points, more wins is ahead; if still tied, the smaller number.
