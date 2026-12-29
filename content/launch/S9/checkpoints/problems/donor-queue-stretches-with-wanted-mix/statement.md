**Count the non-empty stretches that have the wanted mix `x : y : z`.** You get a string with the group of every donor in the order they came: one letter each, `O`, `A` or `B`.

A stretch of **consecutive** donors has the wanted mix if, for some positive number `t` (not always a whole number), it has exactly `t · x` donors of group `O`, `t · y` of group `A` and `t · z` of group `B`.

Write the function `wantedStretches(s, x, y, z)` (in Python and C: `wanted_stretches`).
