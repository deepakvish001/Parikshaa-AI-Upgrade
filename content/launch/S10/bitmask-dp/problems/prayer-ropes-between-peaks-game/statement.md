Find the first club's final coins minus the second club's, when both play perfectly.

- There are `n` peaks. Peak `i` has `value[i]` coins. `m` ropes are planned, each between two different peaks.
- Two clubs take turns, the first club starts. In a turn a club ties **one** untied rope.
- If the tied rope was the last missing rope of a peak, that club takes the peak's coins. One rope can finish both its peaks, and then the club takes both.
- **A club that has just taken coins must tie again.** Otherwise the turn passes.
- The game ends when all ropes are tied. Each club wants its own coins **minus** the other's to be as large as possible.

**Find the first club's coins minus the second club's coins.**

Write the function `bestMargin(value, ropes)` (in Python and C: `best_margin`) that returns this number.
