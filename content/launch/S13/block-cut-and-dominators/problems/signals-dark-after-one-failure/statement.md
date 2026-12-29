**For every signal `x`, find how many other signals go dark if only signal `x` breaks down.** The breakdowns are separate: before each one, all signals work again.

- There are `n` signals, numbered `1` to `n`. Point `0` is the power room, which never fails.
- Signal `i` has cables from every point of one stretch: the points `l_i, l_i + 1, ..., r_i`, where `0 ≤ l_i ≤ r_i < i`.
- A signal gives light as long as it works itself and **at least one** point of its stretch has power.
- The power room always has power, and a signal that gives light passes the power on.
- Before a breakdown all signals give light.

Write the function `darkSignals(n, first, last)` (in Python and C: `dark_signals`) that returns the `n` answers. Here `first[i]` is `l_i` and `last[i]` is `r_i`.
