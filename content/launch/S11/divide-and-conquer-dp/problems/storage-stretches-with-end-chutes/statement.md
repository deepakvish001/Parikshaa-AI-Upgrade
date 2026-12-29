`n` grain bins stand in a row; bin `i` holds `w[i]` quintals. Split the row into exactly `k` **sections**, each an unbroken, non-empty stretch of bins, every bin in one.

Every section gets **one** chute, built only at its **leftmost** or its **rightmost** bin. All grain of the section is pushed to it. Pushing one quintal past one bin costs `1` rupee, so bin `i` costs `w[i]` times the distance `|i - s|` to the chute bin `s`.

**Choose the sections and the chute side of each to make the total cost smallest.**

Write the function `leastMoving(n, k, w)` (in Python and C: `least_moving`) that returns this cost.
