The school ground is marked like a very large chess board. Each square has a position `(x, y)`, and `x` and `y` may be negative. The night watchman starts at `(0, 0)` at minute `0`.

In **every** minute he takes exactly one **diagonal** step: `x` changes by `+1` or `-1`, and `y` also changes by `+1` or `-1`. He can never stand still.

The register has `n` entries in time order. Entry `i` says that at minute `t` he was on square `(x, y)`. The principal suspects the register.

**Find the number of the first entry that the watchman could not have reached, given that all entries before it are true.** Entries are numbered from 1. If one walk can match the whole register, the answer is `0`.

Write the function `firstWrong(n, t, x, y)` (in Python and C: `first_wrong`). The arrays hold the entries from index 0.
