**For each of `q` tests `(l, r)`, find the smallest whole starting strength with which all rocks `l, l+1, ..., r` can be crushed.** `n` rocks stand in a row, rock `i` has hardness `h[i]`.

A crusher of strength `S` can crush a rock only if its hardness is at most `S`. After crushing hardness `x`, its strength becomes `S + x`.

All rocks of the test must be crushed once each, in **any order** you choose. Tests are independent.

Write `leastStart(h, tests)` (in Python and C: `least_start`) that returns the answers in order.
