There are `n` houses in a row, and each has a meter with number wheels. The reading of house `i` is `r[i]`.

A faulty signal travels on the line. When it reaches a meter, the **leftmost wheel that does not show zero turns to zero**. So `5307` becomes `307`, `307` becomes `7`, `7` becomes `0`, and `0` stays `0`. A reading `1002` becomes `2`.

There are `q` messages:
- `1 l r`: the signal reaches every meter of houses `l..r` once.
- `2 i x`: a lineman sets the meter of house `i` to `x`.
- `3 l r`: what is the sum of the readings of houses `l..r`?

**Answer every message of type 3.** Write the function `wheelTotals(n, reading, ops)` (in Python and C: `wheel_totals`) that returns the sums in order.
