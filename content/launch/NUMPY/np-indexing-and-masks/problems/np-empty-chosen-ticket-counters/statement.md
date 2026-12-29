**Write `collect_cash(cash, shifts, counters)`** that returns a two-dimensional array `taken` with `len(shifts)` rows and `len(counters)` columns, and sets the chosen cells of `cash` to `0`.

- `cash` has one row per shift and one column per counter, numbered from `0`.
- `shifts` and `counters` list rows and columns, without repeats, in any order.
- Every chosen shift at every chosen counter is taken: `taken[i][j]` is the money that was at row `shifts[i]`, column `counters[j]`.

All three are `int64` arrays. `taken` must keep the old amounts, so it must not share memory with `cash`. The program around your function prints `taken` as one line, row after row, and then your changed `cash`.
