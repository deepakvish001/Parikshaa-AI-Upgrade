A food app counts last week's orders in a table: `r` rows are cities, `c` columns are cuisines. If the city has nothing to do with the cuisine, every city splits its orders between the cuisines in the same way. Then the count we expect in a cell is

$$E_{ij} = \frac{R_i \cdot C_j}{N}$$

where $R_i$ is the total of row $i$, $C_j$ the total of column $j$ and $N$ the total of the table. With $O_{ij}$ the real count, the whole table's distance from "no link" is

$$S = \sum_{i,j} \frac{(O_{ij} - E_{ij})^2}{E_{ij}} \qquad df = (r' - 1)(c' - 1)$$

**A row or column whose total is 0 tells nothing: leave it out.** $r'$ and $c'$ are the numbers of rows and columns that stay.

A large `S` says that there is a link, but not where. For that, each cell's gap is divided by the standard deviation it would have without a link:

$$d_{ij} = \frac{O_{ij} - E_{ij}}{\sqrt{E_{ij} \left(1 - \frac{R_i}{N}\right) \left(1 - \frac{C_j}{N}\right)}}$$

**Write `link_in_table(table)`.** `table` is an integer array of shape `(r, c)`. Return `S`, `df`, the row and the column of the cell with the largest $|d_{ij}|$, and $d_{ij}$ of that cell **with its sign**. Rows and columns are counted from 0 **in the table as given**, before anything is left out. Sizes of $d$ that differ by at most `0.000000001` (1e-9) count as equal; among equal ones take the smallest row, then the smallest column. If only one row or only one column stays, there is nothing to compare: return `0, 0, -1, -1, 0`. Do not change the input.

The program around your function reads the cases and prints the results.
