Count the pairs of rows that are at a right angle, within a tolerance.

Rows $a$ and $b$ are exactly at a right angle when $a \cdot b = 0$. Recorded numbers are never that clean, so a pair passes when

$$|a \cdot b| \le \text{tol} \cdot \|a\| \cdot \|b\|$$

Here $\|a\|$ is the length of a row, the root of the sum of its squares. One row may be a million times louder than another; that must not change the answer.

**Write `quiet_pairs(rows, tol)`.** `rows` is a float array of shape `(n, d)`.

**Return how many pairs of different rows pass.** Count each pair **once**. A row of only zeros has no direction, so it is in **no** pair. Do not change `rows`.

The surrounding program reads the cases and prints the results.
