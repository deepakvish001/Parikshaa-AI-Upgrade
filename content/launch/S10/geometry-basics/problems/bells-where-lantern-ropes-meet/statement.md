Count the points where at least two of `n` straight ropes pass.

Rope `i` runs from `(ax, ay)` to `(bx, by)`. All ropes lie flat on one level, and **no two ropes share more than one point**.

Such a point is a **meeting point**. A rope's end is part of the rope, so two ropes that only touch also meet. Each meeting point gets **exactly one bell**, however many ropes meet there.

**Return the number of bells.**

Write the function `countBells(ax, ay, bx, by)` (in Python and C: `count_bells`).
