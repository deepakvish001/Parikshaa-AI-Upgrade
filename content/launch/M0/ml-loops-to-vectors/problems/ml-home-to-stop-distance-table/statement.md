Return the Manhattan distance from every home to every bus stop.

Roads run only left-right or up-down, so the walk from a home to a stop is the gap in `x` plus the gap in `y`:

$$\text{walk} = |x_{home} - x_{stop}| + |y_{home} - y_{stop}|$$

The bars $|x|$ mean "drop the minus sign". From $(1, 5)$ to $(4, 3)$ the walk is $3 + 2 = 5$ km.

A table with a row for each item of one list and a column for each item of another is a **pairwise table**.

**Write `walk_table(homes, stops)`.** `homes` has shape `(n, 2)`: one home in a row, `x` then `y`. `stops` has shape `(m, 2)`.

**Return an array of shape `(n, m)`:** row `i`, column `j` is the walk from home `i` to stop `j`.

`n` and `m` are often different. Try to do it without a Python loop. The surrounding program reads the cases and prints the table.
