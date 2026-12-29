**Count the wrong houses** in a binary tree of numbered houses.

- From every house one lane may go left and one right, with more houses further along.
- The rule: for **every** house, all houses along its left lane, near or far, have smaller numbers than it, and all houses along its right lane have larger ones.
- A house is **wrong** if its number breaks the rule with **at least one house above it** on the way from the first house.
- Judge against the numbers as they are now, even if a house above is itself wrong. An equal number also breaks the rule.

Write `wrongBoards(n, val, left, right)` (in Python and C: `wrong_boards`) that returns the count.
