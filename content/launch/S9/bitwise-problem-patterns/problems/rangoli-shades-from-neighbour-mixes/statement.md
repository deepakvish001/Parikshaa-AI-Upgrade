Meera made a rangoli border of `n` dots. Each dot had a **shade number**, a non-negative integer. Water washed the colours away, but her notebook still has one number for every pair of neighbours: `d[i] = shade[i] ^ shade[i+1]`, where `^` is bitwise XOR.

Many rows of shades fit the notebook. Meera buys powder by the shade number, so she wants the row whose **total of all shades is as small as possible**.

**Return that row.** If several rows have the smallest total, return the one whose first shade is smallest.

Write the function `restoreRow(n, d)` (in Python and C: `restore_row`) that returns the `n` shades from left to right.
