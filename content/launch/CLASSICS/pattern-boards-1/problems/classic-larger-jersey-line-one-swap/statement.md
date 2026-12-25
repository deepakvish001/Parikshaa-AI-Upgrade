Players of a school team stand in a line, and `a[i]` is the number on the jersey of the player at place `i`. Numbers can repeat.

Lines are compared like words in a dictionary: look at the first place where they differ; the line with the smaller number there is the smaller line.

The coach may **swap two players at most once**. **Return the largest line she can get that is strictly smaller than the present one.** If no swap gives a smaller line, return the line unchanged.

Write the function `oneSwapDown(a)` (in Python and C: `one_swap_down`).
