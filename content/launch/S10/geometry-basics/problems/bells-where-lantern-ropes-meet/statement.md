For a festival, `n` straight ropes are stretched across a temple courtyard. Rope `i` runs from `(ax, ay)` to `(bx, by)`. Ropes are flat on one level, and **no two ropes share more than one point**.

A point is a **meeting point** if at least two ropes pass through it. A rope's end counts as part of the rope, so two ropes that only touch also meet.

The priest hangs **exactly one bell at every meeting point**, however many ropes meet there.

**Count the bells.**

Write the function `countBells(ax, ay, bx, by)` (in Python and C: `count_bells`) that returns the number of bells.
