**Find the bug** in a tool that reports how many units of each ReLU layer are dead (give 0 for every input). The data does not fit in memory at once, so it is read in batches.

`layers` is a list of pairs `(W, b)`. For a layer with $p$ inputs and $q$ units, `W` has shape $(p, q)$ and `b` shape $(q,)$. A row $h$ goes through a layer as

$$h \leftarrow \max(0, \; h W + b)$$

unit by unit, and the result goes into the next layer. `batches` is a list of 2-D arrays, one row per input; batches may have different numbers of rows.

**`dead_shares(batches, layers)` should:**

- send every row of every batch through all layers;
- call a unit dead when its output is 0 for **all** rows of the whole data set, all batches together;
- return, for each layer, the number of dead units divided by the number of units.

Do not change the inputs.

**What people see.** The same network and data give a different report when the batch size changes. With everything in one batch the shares are right. With batches of one row the tool says almost everything is dead, yet the network works very well.

**Find what is wrong and repair `dead_shares`.**
