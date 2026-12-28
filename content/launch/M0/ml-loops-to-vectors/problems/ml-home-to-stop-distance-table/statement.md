A school is planning its bus stops. All roads in the town run either left-right or up-down, so nobody can walk along a slant. To go from a home to a stop you walk the gap in `x`, then the gap in `y`:

$$\text{walk} = |x_{home} - x_{stop}| + |y_{home} - y_{stop}|$$

The bars $|\ |$ mean "drop the minus sign". From $(1, 5)$ to $(4, 3)$ the walk is $3 + 2 = 5$ km.

The school wants this for **every home with every stop**. Such a table, with one row for each item of one list and one column for each item of another, is called a **pairwise table**.

**Write `walk_table(homes, stops)`.** `homes` is an array of shape `(n, 2)`: one home in a row, `x` then `y`. `stops` has shape `(m, 2)`. Return an array of shape `(n, m)`: the number in row `i`, column `j` is the walk from home `i` to stop `j`.

`n` and `m` are often different. Try to do it without a Python loop. The program around your function reads the cases and prints the table.
