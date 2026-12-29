Scale every row of a 2-D array to length 1, keeping its direction.

A print has `d` numbers, one per ink, positive or negative. A faint and a strong print of one photo have the same **mix**, so we compare them as **unit vectors**:

$$\|x\| = \sqrt{x_1^2 + x_2^2 + \ldots + x_d^2} \qquad u = \frac{x}{\|x\|}$$

Here $\|x\|$ is the length of row $x$, $x_j$ its number for ink $j$, and $u$ the answer for this row.

A row of all zeros has no direction, so it **stays all zeros**. Any other row, however short, must come out with length 1.

**Write `cut_to_one(prints)`.** `prints` is a 2-D float array with `n` rows and `d` columns, **one print per row**.

**Return an array of the same shape with every row of length 1.** Do not change the input. The surrounding program reads the cases and prints the results.
