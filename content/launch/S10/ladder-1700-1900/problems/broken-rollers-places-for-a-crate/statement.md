After some rollers have broken, count the places where a crate of length `len` can still rest.

There are `n` rollers in a row, numbered `1` to `n`, all working at first. Then `m` of them break one after another: the `j`-th breakdown is roller `b_j`. A broken roller stays broken.

A crate of length `len` can rest only on `len` **neighbouring working rollers**. Two resting places are different if they start at different rollers.

There are `q` questions `t len`: **after the first `t` breakdowns, in how many places can a crate of length `len` rest?**

Write the function `countPlaces(n, breaks, asks)` (in Python and C: `count_places`) that returns the answers in question order.
