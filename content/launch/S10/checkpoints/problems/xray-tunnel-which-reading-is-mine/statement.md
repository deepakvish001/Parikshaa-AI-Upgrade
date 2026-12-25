A screening tunnel has a counter at each end. The entry counter noted the seconds `in[1] < in[2] < ... < in[n]` at which the `n` bags went in. The exit counter noted the seconds `out[1] < out[2] < ... < out[n]` at which bags came out. Neither counter reads tags.

Bags can pass each other inside, but every bag stays in the tunnel for **at least `a` and at most `b` seconds**. An **explanation** gives every entry its own exit reading (each exit reading is used exactly once) so that every stay is from `a` to `b` seconds.

**For every entry `i`, find the smallest and the largest index `j` such that some explanation gives `out[j]` to entry `i`.** If the two logs have no explanation at all, the answer is just `-1`.

Write the function `possibleReadings(n, a, b, in, out)` (in Python and C: `possible_readings`). It returns the two lists of indexes, or says that there is no explanation.
