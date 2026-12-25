A long ward has `n` beds in a row, each with a night lamp that is on (`1`) or off (`0`). The string `s` shows the lamps now, and the string `t` shows how the night sister wants them.

Her switch can press **three neighbouring lamps at once**: each of the three changes from on to off, or from off to on.

A nurse is given charge of one stretch of beds `l, l+1, ..., r`. She may press the switch any number of times, but all three lamps of every press must be inside her stretch. A stretch is **fixable** if she can make its lamps look exactly as in `t`.

**Count the fixable stretches.** Each stretch is checked on its own, starting from `s`.

Write the function `countStretches(s, t)` (in Python and C: `count_stretches`) that returns the count.
