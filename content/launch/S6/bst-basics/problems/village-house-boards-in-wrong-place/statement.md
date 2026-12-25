A new village has forked lanes: from every house, one lane may go left and one right, and more houses stand further along. Each house has a number board.

The plan says that for **every** house, all houses along its left lane, near or far, must have smaller numbers than it, and all houses along its right lane must have larger numbers. The painter made mistakes. A house is **wrong** if its board breaks the plan with **at least one house above it** on the way from the first house. Judge each house against the numbers as they are painted now, even if a house above is itself wrong. An equal number also breaks the plan.

**Count the wrong houses.**

Write the function `wrongBoards(n, val, left, right)` (in Python and C: `wrong_boards`) that returns the count.
