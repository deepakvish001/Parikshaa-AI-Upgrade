Make an empty medicine rack of `r` shelves with `c` boxes each. Every box has a **count** of strips and a **list of batch numbers**.

**Write the function `build_rack(r, c)`.** It returns a pair `(counts, batches)`: `counts` is `r` lists of `c` zeros, and `batches` is `r` lists of `c` **empty lists**. Every box must be independent of every other box, and each call must give a completely new rack.

The program around your function calls `build_rack` twice, then for every delivery adds 1 to one count and appends the batch number to the same box.
