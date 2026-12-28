A lab has a small network that finds kites in photos of the January sky. A unit that gives 0 for every photo is **dead**: it uses memory and learns nothing. The photos do not fit into memory together, so a tool reads them in batches and reports how much of each layer is dead. A junior engineer wrote it, and you review it.

`layers` is a list of pairs `(W, b)`. For a layer with $p$ inputs and $q$ units, `W` has shape $(p, q)$ and `b` has shape $(q,)$. A row $h$ of numbers goes through the layer as

$$h \leftarrow \max(0, \; h W + b)$$

taken for each unit alone, and the result goes into the next layer. `batches` is a list of 2-D arrays, one row for each photo; batches may have different numbers of rows. This is what `dead_shares(batches, layers)` **should** do:

- Send every row of every batch through all layers.
- A unit is dead when its output is 0 for **all** rows of the whole data set, all batches together.
- For each layer return the number of its dead units divided by the number of its units.

Return a list with one share for each layer. Do not change the inputs.

**What people see.** The same network and the same photos give a different report when the batch size changes. With all photos in a single batch the shares agree with a slow check. With batches of one photo the tool says that almost everything is dead, and yet the network finds kites very well.

The program runs. **Find what is wrong and repair `dead_shares`.**
