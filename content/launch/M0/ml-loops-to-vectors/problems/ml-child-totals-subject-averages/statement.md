A teacher keeps one marks table. Every **row** is a child and every **column** is a subject. Two people ask about it:

- Parents ask for each child's **total**: add the marks along the child's row.
- The principal asks for each subject's **average**: add the marks down the subject's column and divide by the number of children.

**New word: axis.** An axis is a direction in a table. In a table with `n` rows and `d` columns, axis 0 goes **down** the rows and has length `n`. Axis 1 goes **across** the columns and has length `d`. When you add along an axis, that axis disappears: adding along axis 0 leaves `d` numbers, and adding along axis 1 leaves `n` numbers.

$$total_i = \sum_{j} x_{ij} \qquad average_j = \frac{1}{n}\sum_{i} x_{ij}$$

Here $x_{ij}$ is the mark of child $i$ in subject $j$, and $\sum$ means "add them all".

**Write `totals_and_averages(marks)`.** `marks` is an array of shape `(n, d)`: `n` children and `d` subjects. Return two arrays: first the `n` totals, then the `d` averages.

The program around your function reads the cases and prints the results.
