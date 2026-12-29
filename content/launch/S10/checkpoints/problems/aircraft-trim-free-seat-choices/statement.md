Choose a side for every undecided passenger so that the largest left-right difference during boarding is as small as possible.

- Passengers board one by one. String `s` has `L` or `R` for those who already chose, and `?` for the rest.
- **You choose** all the `?` sides before boarding, knowing the whole string.
- After each passenger sits, the **tilt** is the difference between the counts on the left and right, without sign.

**Find the smallest possible value of the largest tilt.**

Write the function `smallestTilt(s)` (in Python and C: `smallest_tilt`).
