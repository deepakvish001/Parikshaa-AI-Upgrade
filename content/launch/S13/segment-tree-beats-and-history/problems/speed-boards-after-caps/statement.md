An expressway near Jaipur has `n` parts in a row. Part `i` has the speed limit `s_i`.

The road is made of `k` sections with `g` parts each, one after another, so `n = k · g`. At the start all parts of one section have the same limit. The code around your function already builds the full list.

A driver who enters at part `l` and leaves after part `r` sees a **board** at the start of part `l`. After that, a new board stands only where the limit changes, that is, at the start of a part whose limit differs from the part just before it. So limits `60 60 80 60` need 3 boards.

The road office works in `q` steps:

- `1 l r x`: rain. Every limit above `x` on the parts from `l` to `r` is lowered to `x`. The others stay as they are.
- `2 l r v`: repairs are done. Every limit on the parts from `l` to `r` goes up by `v`.
- `3 l r`: a driver plans to drive from part `l` to part `r`, with the limits as they are now.

**For every step of type 3, find how many boards the driver sees.**

Write the function `speedBoards(n, limit, steps)` (in Python and C: `speed_boards`) that returns the answers in order.
