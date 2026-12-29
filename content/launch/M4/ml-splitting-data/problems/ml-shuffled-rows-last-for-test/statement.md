Mix the rows by a given order and cut off the **last** ones as the test pile.

The row at place `i` of the mixed list is row number `order[i]` of the office list. Rows are numbered from 0.

The size of the test pile comes from `percent`:

1. Take `percent` percent of the `n` rows, rounded to the nearest whole number. An exact half goes **up**, so 2.5 becomes 3.
2. If this gives 0, use 1. If it gives `n`, use `n - 1`. Both piles hold at least one row.

**Write `split_rows(rows, order, percent)`.** `rows` is a 2-D array with one meter row per line. The **last** rows of the mixed list are the test pile and all rows before them the train pile. **Return the two 2-D arrays `train, test`**, each in the order of the mixed list. Do not change the inputs.
