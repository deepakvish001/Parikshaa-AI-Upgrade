Meera has `n` days before her finals. Her energy is a number from 0 to `cap`, and she starts day 1 with full energy, `cap`.

Each day she does one of two things:
- **Study**: allowed only if her energy is at least 1. Energy drops by 1 and she gains `gain[i]` marks.
- **Rest**: she gains nothing, and energy goes up by 2, but never above `cap`.

**Find the largest total marks she can gain.**

Write the function `bestMarks(n, cap, gain)` (in Python and C: `best_marks`) that returns it.
