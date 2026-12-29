From a marks table, return every child's total and every subject's average.

**Write `totals_and_averages(marks)`.** `marks` is an array of shape `(n, d)`: `n` children (rows) and `d` subjects (columns).

**Return two arrays:** first the `n` totals, then the `d` averages.

- A child's total: add the marks along the child's row.
- A subject's average: add the marks down the column and divide by the number of children.

$$total_i = \sum_{j} x_{ij} \qquad average_j = \frac{1}{n}\sum_{i} x_{ij}$$

Here $x_{ij}$ is the mark of child $i$ in subject $j$.

**New word: axis**, a direction in a table. Axis 0 goes **down** the rows and has length `n`; axis 1 goes **across** the columns and has length `d`. Adding along an axis removes it: along axis 0 leaves `d` numbers, along axis 1 leaves `n`.

The surrounding program reads the cases and prints the results.
