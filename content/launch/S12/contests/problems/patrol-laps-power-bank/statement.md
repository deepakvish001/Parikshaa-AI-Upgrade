A ranger walks the same loop through the jungle again and again. The loop has `n` stretches. She carries a power bank that holds between `0` and `c` units, and it has `e` units when she starts.

Stretch `i` changes the charge by `a_i`: in open places her solar sheet adds, under thick trees the radio drains. After each stretch the charge is cut back into range: more than `c` becomes `c`, less than `0` becomes `0`. She keeps walking even with an empty power bank.

**Find the charge after she has walked the whole loop `k` times.**

Write the function `chargeAfterLaps(n, c, e, k, a)` (in Python and C: `charge_after_laps`) that returns it.
