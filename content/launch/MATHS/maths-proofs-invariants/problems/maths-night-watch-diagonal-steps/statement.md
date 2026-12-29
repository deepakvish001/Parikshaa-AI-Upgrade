A watchman starts at `(0, 0)` at minute `0`, on a board where `x` and `y` may be negative. In **every** minute he takes exactly one **diagonal** step: `x` changes by `+1` or `-1`, and `y` also by `+1` or `-1`. He can never stand still.

A register has `n` entries in time order; entry `i` says that at minute `t` he was on square `(x, y)`.

**Find the number of the first entry that he could not have reached, given that all entries before it are true.** Entries are numbered from 1. If one walk can match the whole register, the answer is `0`.

Write the function `firstWrong(n, t, x, y)` (in Python and C: `first_wrong`). The arrays hold the entries from index 0.
