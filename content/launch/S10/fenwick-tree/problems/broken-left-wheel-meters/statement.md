Keep house meter readings while signals erase their leading digits.

`n` houses each have a reading `r[i]`. A signal turns the **leftmost wheel that does not show zero** to zero: `5307` becomes `307`, `307` becomes `7`, `7` becomes `0`, `0` stays `0`, and `1002` becomes `2`.

There are `q` messages:

- `1 l r`: the signal reaches every meter of houses `l..r` once.
- `2 i x`: the meter of house `i` is set to `x`.
- `3 l r`: what is the sum of the readings of houses `l..r`?

**Answer every message of type 3.** Write the function `wheelTotals(n, reading, ops)` (in Python and C: `wheel_totals`) that returns the sums in order.
