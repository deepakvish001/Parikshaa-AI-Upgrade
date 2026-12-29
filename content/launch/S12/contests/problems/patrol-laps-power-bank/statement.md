**Find the charge of a power bank after the whole loop is walked `k` times.**

- The loop has `n` stretches.
- The power bank holds between `0` and `c` units, and has `e` units at the start.
- Stretch `i` changes the charge by `a_i`.
- After each stretch the charge is cut back into range: more than `c` becomes `c`, less than `0` becomes `0`.
- The walk goes on even with an empty power bank.

Write the function `chargeAfterLaps(n, c, e, k, a)` (in Python and C: `charge_after_laps`) that returns it.
