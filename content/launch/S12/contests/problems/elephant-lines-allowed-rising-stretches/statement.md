**Count the good lines of `n` elephants of different heights, modulo `998244353`.**

- A line is cut into **rising stretches**: a block of neighbours in which every elephant is taller than the one before it, and which cannot be made longer on either side.
- So a new stretch begins exactly where the next elephant is shorter. For heights `2, 5, 6, 1, 4, 3` the stretches are `2 5 6`, `1 4` and `3`, of sizes 3, 2 and 1.
- There is a list of `m` allowed sizes. A line is **good** if the size of every one of its rising stretches is on the list.
- Two lines are different if some position holds a different elephant.

Write the function `countLineups(n, sizes)` (in Python and C: `count_lineups`).
