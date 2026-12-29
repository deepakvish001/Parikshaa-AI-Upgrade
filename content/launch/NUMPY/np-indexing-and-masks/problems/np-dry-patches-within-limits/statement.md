**Write `settle_plot(field, r1, r2, c1, c2, lo, hi)`** that changes `field` itself and returns, as an `int`, how many cells got a new value.

- `field` is a two-dimensional `int64` array with `h` rows and `w` columns.
- The plot is rows `r1` to `r2` and columns `c1` to `c2`, counted from `1`, both ends included.
- Inside the plot, every value below `lo` must become `lo` and every value above `hi` must become `hi`.
- Cells outside the plot must stay as they are.

The program around your function prints the returned number and then the whole of your changed `field`.
