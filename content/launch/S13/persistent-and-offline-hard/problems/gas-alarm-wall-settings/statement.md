**Change a grid of alarm settings at the least total cost so that rows and columns never decrease.** A mine has `r` levels, level `1` on top, each with `c` alarms numbered `1` to `c` from west to east. Alarm `j` of level `i` is set to `a[i][j]`.

Both rules must hold:

- along a level, west to east, a setting is never smaller than the one before;
- straight down, a setting is never smaller than the same number on the level above.

Any whole number may be set. Moving alarm `j` of level `i` by 1 unit up or down costs `w[i][j]` rupees, so a change from `a` to `b` costs `w[i][j] · |a - b|`.

Write `leastCost(r, c, a, w)` (in Python and C: `least_cost`) that returns this cost.
