Decide each day whether to study or rest, for the most marks with limited energy.

There are `n` days. Energy is a number from 0 to `cap`, and you start day 1 with `cap`. Each day you do one of two things:

- **Study**: allowed only if your energy is at least 1. Energy drops by 1 and you gain `gain[i]` marks.
- **Rest**: you gain nothing, and energy goes up by 2, but never above `cap`.

**Return the largest total marks you can gain.**

Write the function `bestMarks(n, cap, gain)` (in Python and C: `best_marks`) that returns it.
