Beside the dam, `n` grain bins stand in one row. Bin `i` holds `w[i]` quintals. The row must be split into exactly `k` **sections**: each section is an unbroken, non-empty stretch of bins, and every bin is in one section.

Every section gets **one** chute, and it can be built only at the section's **leftmost** bin or its **rightmost** bin. All grain of the section is pushed to its chute. Pushing one quintal past one bin costs `1` rupee, so bin `i` costs `w[i]` times the distance `|i - s|` to the chute bin `s`.

**Choose the sections and the chute side of each to make the total cost smallest.**

Write the function `leastMoving(n, k, w)` (in Python and C: `least_moving`) that returns this cost.
