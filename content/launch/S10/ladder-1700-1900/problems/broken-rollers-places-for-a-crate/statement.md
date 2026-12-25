A long roller conveyor has `n` rollers in a straight row, numbered `1` to `n`, all working at first. Then `m` of them break, one after another: the `j`-th breakdown is roller `b_j`. A broken roller stays broken.

A crate of length `len` can rest on the conveyor only on `len` **neighbouring working rollers**. Two resting places are different if they start at different rollers.

You get `q` questions `t len`: **after the first `t` breakdowns, in how many places can a crate of length `len` rest?**

Write the function `countPlaces(n, breaks, asks)` (in Python and C: `count_places`) that returns the answers in the order of the questions.
