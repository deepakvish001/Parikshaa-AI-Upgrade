Count the ways to put `n` different plants in a ring so that no harmful pair are neighbours.

The spots are numbered `1` to `n`, and spot `n` is next to spot `1`. The plants are numbered `1` to `n`, and exactly one goes in each spot.

There are `m` pairs of plants that harm each other, and **the two plants of a pair must not be in neighbouring spots**.

**Return the number of ways,** modulo `1000000007`. Two ways are different if some spot gets a different plant, so turning a ring by one spot gives a different way.

Write the function `countRings(n, pairs)` (in Python and C: `count_rings`).
