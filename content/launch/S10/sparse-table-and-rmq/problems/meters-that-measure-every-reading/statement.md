A feeder line has `n` transformers in a row, and transformer `i` has rating `c[i]`. In a block `l..r`, a transformer is a **base transformer** if its rating divides the rating of **every** transformer of the block (its own too).

**For each query, count the base transformers of the block `l..r`.** Transformers with the same rating are counted separately. The answer can be `0`.

Write the function `baseCount(c, queries)` (in Python and C: `base_count`) that returns one count per query, in order.
