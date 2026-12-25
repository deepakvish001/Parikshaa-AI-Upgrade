A honey farm near Bharatpur has bee boxes in `r` rows and `c` columns. Emptying the box in row `i`, column `j` brings `honey[i][j]` rupees. The number can be negative: some boxes are so angry that the medicine costs more than the honey.

Every morning Harpal makes one **walk**. He starts at any box and stops at any box. From a box he steps to a box beside it in the same row or column. He empties every box he stands at, also the first and the last one, and he never comes to a box twice. A walk has at least one box; a walk with only one box is fine.

For tomorrow there are `q` reports. Report `t` says: "the box in row `a`, column `b` is worth `x` rupees instead of its old value". The reports do not add up: for each one, **all other boxes have the values of the first table**.

**For each report, find the largest total Harpal can earn with one walk.**

Write the function `bestWalks(r, c, honey, reports)` (in Python and C: `best_walks`) that returns the answers in the order of the reports.
