Around a clock tower there are `n` flower spots in a ring, numbered `1` to `n`. Spot `n` is next to spot `1`. The gardener has `n` different plants, numbered `1` to `n`, and puts exactly one in each spot.

Some plants harm each other. There are `m` such pairs, and **the two plants of a pair must not be in neighbouring spots**.

**Count the ways to plant the ring,** modulo `1000000007`. The spots are numbered, so two ways are different if some spot gets a different plant. Turning a ring by one spot gives a different way.

Write the function `countRings(n, pairs)` (in Python and C: `count_rings`) that returns this count.
