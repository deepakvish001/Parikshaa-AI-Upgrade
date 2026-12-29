Find the cheapest way to turn string `s` into string `t` when whole blocks can be added or removed.

The operations and their prices are:
- **change** one letter into another: `r` rupees;
- **remove a block** of `k` neighbouring letters in one go: `o + k·e` rupees;
- **add a block** of `k` letters in one place: also `o + k·e` rupees.

Letters that stay as they are cost nothing.

**Return the smallest cost to turn `s` into `t`.**

Write the function `editCost(s, t, r, o, e)` (in Python and C: `edit_cost`).
