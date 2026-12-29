Find which turns of a ring of `n` levels can be made to match a plan `b`.

- The lantern in place `i` glows at level `a[i]`, from `0` to `m - 1`.
- First, turn the frame by `r` places (`0 ≤ r < n`): then place `i` holds the lantern that was in place `(i + r) mod n`.
- Second, press the common button `x` times: each press raises **every** lantern by 1, and level `m - 1` becomes `0`.

A turn `r` is **good** if some number of presses makes the ring match `b` exactly.

**Return how many turns are good, and the fewest presses needed over all good turns.**

Write the function `lanternTurns(n, m, a, b)` (in Python and C: `lantern_turns`).
