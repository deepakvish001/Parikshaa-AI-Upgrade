The warden of a hostel in Kota has a table of students: one row for each student, one column for each fact. Many cells are empty and hold `nan`. No single repair suits every column, so the warden writes one word above each column:

- `drop`: this fact is needed, so a student without it is taken out of the table,
- `mean`: fill the gaps with the average of the column,
- `median`: fill the gaps with the middle value of the column,
- `flag`: fill the gaps with `0`, and add a new column that holds `1` where there was a gap and `0` elsewhere.

The order matters:

1. First take out **every** row that has a gap in any `drop` column.
2. Then work out averages and middle values, only from the rows that are **left** and only from the values that are present there.
3. The new flag columns stand after all old columns, in the order of their `flag` columns.

For the median, sort the present values. With an odd count take the middle one; with an even count take the average of the two middle ones. If a `mean` or `median` column has no present value left, fill its gaps with `0`.

**Write `repair_table(table, policy)`.** `table` is a 2-D float array with `n` rows and `c` columns, `policy` a list of `c` words. Return a 2-D array with the rows that are left, in their old order, and `c` plus the number of `flag` columns as its columns. If no row is left, it has 0 rows but still all its columns. Do not change `table`.
