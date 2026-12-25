There are `n` peaks, and peak `i` has a shrine box with `value[i]` coins. `m` prayer-flag ropes are planned, each between two different peaks.

Two village clubs tie the ropes. They take turns, and the first club starts. In a turn a club ties **one** rope that is not tied yet.

When a tied rope was the last missing rope of a peak, the club that tied it takes that peak's coins. One rope can finish both of its peaks, and then the club takes both. **A club that has just taken coins must tie again.** Otherwise the turn passes to the other club.

The game ends when all ropes are tied. Each club wants to finish with its own coins **minus** the other club's coins as large as possible, and both play perfectly.

**Find the first club's coins minus the second club's coins.**

Write the function `bestMargin(value, ropes)` (in Python and C: `best_margin`) that returns this number.
