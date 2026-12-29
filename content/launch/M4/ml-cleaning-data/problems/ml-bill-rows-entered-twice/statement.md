Remove repeated rows from a table of bill entries, keeping the first copy of each.

**Write `keep_first(rows)`.** `rows` is a 2-D `int64` array with `n` rows and `c` columns. Each row is one bill entry (bill number, item code, pieces and so on).

- Two rows are the **same** only when they agree in **every** column.
- `rows[i]` is row `i`, and `rows[[0, 2]]` picks rows 0 and 2 in that order. This way of picking whole rows is the new thing here.

**Return a 2-D array** with the same columns in which each different row appears once. The first of its copies stays and all later copies go. The rows that stay keep the order they had. Do not change `rows`.
