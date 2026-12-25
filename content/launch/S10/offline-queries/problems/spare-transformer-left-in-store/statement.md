An electricity board keeps `n` spare transformers in its store. Transformer `i` has capacity `c_i` and is sent out on day `d_i`. From day `d_i` onwards it is no longer in the store.

An engineer asks `q` questions. Each one gives a `day` and a `need`.

**For every question, find the smallest capacity that is at least `need` among the transformers still in the store on that day. If there is none, the answer is `-1`.**

The questions do not remove anything, and they can come in any order of days.

Write the function `spareSizes(cap, out, days, needs)` (in Python and C: `spare_sizes`) that returns one answer for each question.
