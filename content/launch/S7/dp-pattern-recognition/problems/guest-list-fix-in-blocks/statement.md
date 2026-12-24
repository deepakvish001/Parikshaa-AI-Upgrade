A wedding seating row is written as a string `s`, one letter for the family of each guest. The family wants the row to become the string `t`. The planner charges:
- **change** one letter into another: `r` rupees;
- **remove a block** of `k` neighbouring letters in one go: `o + k·e` rupees;
- **add a block** of `k` letters in one place: also `o + k·e` rupees.

Letters that stay as they are cost nothing.

**Find the smallest cost to turn `s` into `t`.**

Write the function `editCost(s, t, r, o, e)` (in Python and C: `edit_cost`).
