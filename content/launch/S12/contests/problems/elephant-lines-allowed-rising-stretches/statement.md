`n` elephants of different heights stand in a line for the safari parade. The mahouts cut the line into **rising stretches**: a rising stretch is a block of neighbouring elephants in which every elephant is taller than the one before it, and which cannot be made longer on either side.

So a new stretch begins exactly where the next elephant is shorter. For heights `2, 5, 6, 1, 4, 3` the stretches are `2 5 6`, `1 4` and `3`, of sizes 3, 2 and 1.

The parade has a list of `m` allowed sizes. A line is **good** if the size of every one of its rising stretches is on the list.

**Count the good lines of all `n` elephants, modulo `998244353`.** Two lines are different if some position holds a different elephant.

Write the function `countLineups(n, sizes)` (in Python and C: `count_lineups`).
