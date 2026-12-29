For each question, find the smallest capacity of at least `need` among the transformers still in the store on that `day`.

There are `n` transformers. Transformer `i` has capacity `c_i` and is sent out on day `d_i`. From day `d_i` onwards it is no longer in the store.

Each of `q` questions gives a `day` and a `need`.

**Return that smallest capacity, or `-1` if there is none.** Questions do not remove anything, and their days can come in any order.

Write the function `spareSizes(cap, out, days, needs)` (in Python and C: `spare_sizes`) that returns one answer for each question.
