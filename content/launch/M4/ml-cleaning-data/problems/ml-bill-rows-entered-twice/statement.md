Every night two helpers at a kirana store in Kanpur type the day's paper bills into one table. Some bills get typed twice, and then the sales look bigger than they were.

The table is a **2-D array**: each row is one bill entry, each column one fact about it (bill number, item code, pieces and so on). `rows[i]` is row `i`, and `rows[[0, 2]]` picks rows 0 and 2 in that order. This way of picking whole rows is the new thing here.

Two rows are the **same** only when they agree in **every** column.

**Write `keep_first(rows)`.** `rows` is a 2-D `int64` array with `n` rows and `c` columns. Return a 2-D array with the same columns in which each different row appears once: the first of its copies stays, all later copies go. The rows that stay keep the order they had. Do not change `rows`.
