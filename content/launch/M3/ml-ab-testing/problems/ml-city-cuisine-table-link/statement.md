Compute the chi-square statistic of a contingency table and find the most unusual cell.

Rows are cities and columns cuisines, `r` × `c`. With $R_i$, $C_j$ the row and column totals and $N$ the total, the expected count is

$$E_{ij} = \frac{R_i \cdot C_j}{N}$$

and with observed $O_{ij}$:

$$S = \sum_{i,j} \frac{(O_{ij} - E_{ij})^2}{E_{ij}} \qquad df = (r' - 1)(c' - 1)$$

**Leave out rows and columns with total 0.** $r'$, $c'$ are those that stay.

Each cell's standardised residual is

$$d_{ij} = \frac{O_{ij} - E_{ij}}{\sqrt{E_{ij} \left(1 - \frac{R_i}{N}\right) \left(1 - \frac{C_j}{N}\right)}}$$

**Write `link_in_table(table)`.** `table` is an integer array of shape `(r, c)`.

**Return `S`, `df`, the row and column of the cell with the largest $|d_{ij}|$, and that $d_{ij}$ with its sign.** Indices count from 0 **in the table as given**. Sizes within `0.000000001` (1e-9) are equal; take the smallest row, then smallest column. If only one row or column stays, return `0, 0, -1, -1, 0`. Do not change the input.

The surrounding program reads the cases and prints the results.
