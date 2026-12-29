Pour water on farm plots from one tank, order by order, until an order cannot be met. The farm has `r` rows of `c` plots, and the tank has `tank` litres.

**Write `water_plots(r, c, tank, orders, note)`.** `orders` is an iterator: it can be read only once. An order `(i, j, a)` asks for `a` litres in the plot at row `i`, column `j` (counted from 0). For each order, in turn:
- if `a` is more than the water left, **stop**. This order gets nothing, and no later order is read, even a small one;
- else pour it, and call `note(i, j, total)` once, where `total` is the water now in that plot.

**Return `(grid, left)`:** a list of `r` lists with the litres in every plot, and the water left.

The program around your function counts the orders you read and the calls to `note`, and folds the notes into one code number.
