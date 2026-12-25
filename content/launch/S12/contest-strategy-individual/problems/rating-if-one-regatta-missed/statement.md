A yacht club updates a sailor's rating after each regatta. With rating `r` and performance `p`, the new rating is **`(3·r + p) / 4`, rounded down**. A sailor starts with rating `start` and sails `n` regattas with performances `perf[0..n−1]`.

The sailor wonders about each regatta in turn: **what would the final rating be if only that regatta had been missed?** A missed regatta leaves the rating unchanged, and all other performances stay the same.

Write the function `ratingsWithoutOne(start, perf)` (in Python and C: `ratings_without_one`) that returns the `n` final ratings, one for each missed regatta.
