Make a short quality report for each column of a meter table, and count the repeated rows.

`table` is a 2-D float array with $N$ rows and $c$ columns, and `nan` stands for a missing value. For each column find:

- `missing`: how many values are missing;
- `distinct`: how many **different** values are present; missing ones are not counted;
- `outside`: how many present values are smaller than the column's `low` or larger than its `high`; a value equal to a limit is fine;
- `verdict`: the first line of this list that is true, from top to bottom:

| code | true when |
|---|---|
| 4 | every value is missing |
| 3 | exactly one different value is present |
| 2 | more than `most` percent of the $N$ values are missing |
| 1 | `outside` is more than 0 |
| 0 | nothing above is true |

For the whole table find `repeated`: how many rows are equal to some **earlier** row in every column. Here two missing values in the same column count as equal.

**Write `check_report(table, low, high, most)`.** `low` and `high` are 1-D arrays of length $c$ and `most` is a whole number. **Return `report`**, an integer array with $c$ rows and the 4 columns `missing`, `distinct`, `outside`, `verdict`, **and then `repeated`**. Do not change `table`.

The tables are long. The program writes the rows of a case `copies` times one under the other, so $N = n \cdot \text{copies}$, and calls your function **once** on the long table. Reading values one by one, as in `table[i, j]`, can run out of time; a loop over the columns is fine.
