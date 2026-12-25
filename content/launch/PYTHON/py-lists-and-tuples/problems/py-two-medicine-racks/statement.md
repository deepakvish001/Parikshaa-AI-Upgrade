A hospital ward has two medicine racks, each with `r` shelves and `c` boxes on every shelf. Each box has a **count** of strips and a **list of batch numbers** put into it.

**Write the function `build_rack(r, c)`.** It returns a pair `(counts, batches)`: `counts` is `r` lists of `c` zeros, and `batches` is `r` lists of `c` **empty lists**. Every box must be independent of every other box, and each call must give a completely new rack.

The program around your function is written for you. It calls `build_rack` twice, then for every delivery adds 1 to one count and appends the batch number to the same box.
