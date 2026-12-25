A coal mine has `r` levels, level `1` on top. Every level has `c` gas alarms, numbered `1` to `c` from west to east. Alarm `j` of level `i` is set to `a[i][j]` units of gas.

A new safety rule wants the settings to be in order:

- along a level, from west to east, a setting is never smaller than the one before it;
- straight down, a setting is never smaller than the one of the same number on the level above.

An alarm can be set to any whole number. Moving alarm `j` of level `i` up or down by 1 unit costs `w[i][j]` rupees, so a change from `a` to `b` costs `w[i][j] · |a - b|`.

**Find the least total cost after which both rules hold everywhere.**

Write the function `leastCost(r, c, a, w)` (in Python and C: `least_cost`) that returns this cost.
