A carpenter drills a square board of `n` rows and `n` columns. In each hole stands a peg, and a table `A` holds the peg heights (a height below zero is a peg pushed in). The **middle** is the line of places where the row number and the column number are equal.

A board gets the **first** name of this list that fits:

- `identity`: every middle number is 1 and all others are 0
- `diagonal`: all numbers outside the middle are 0
- `upper`: all numbers below the middle are 0
- `lower`: all numbers above the middle are 0
- `none`: nothing above fits

The heights were measured by a machine, so a number counts as 0 when it is at most $10^{-9}$ away from 0, and as 1 when it is at most $10^{-9}$ away from 1.

For the first four names the product of the middle numbers has a meaning: it says how many times bigger the table makes an area or a volume (a minus sign means it is also flipped).

$$\text{size} = A_{11} \cdot A_{22} \cdot \ldots \cdot A_{nn}$$

**Write `board_shape(A)`.** `A` is an `(n, n)` float array. Return the name and the size. For `none` the size is `0.0`, because there the middle alone does not tell it. Do not change `A`.
