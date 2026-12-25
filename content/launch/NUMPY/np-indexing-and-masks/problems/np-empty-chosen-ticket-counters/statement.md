A railway station keeps the cash of its ticket counters in a grid `cash`: one row for every shift and one column for every counter, both numbered from `0`. The cashier gives a list `shifts` of rows and a list `counters` of columns, each without repeats, in any order.

He takes the money of **every chosen shift at every chosen counter**, and those cells become `0`.

**Write `collect_cash(cash, shifts, counters)`** that returns a two-dimensional array `taken` with `len(shifts)` rows and `len(counters)` columns, and sets the chosen cells of `cash` to `0`. `taken[i][j]` is the money that was at row `shifts[i]`, column `counters[j]`.

All three are `int64` arrays. `taken` must keep the old amounts, so it must not share memory with `cash`. The program around your function prints `taken` as one line, row after row, and then your changed `cash`.
