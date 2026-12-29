For every bag, find the earliest and latest exit reading that could be its own.

- Entry seconds `in[1] < in[2] < ... < in[n]` and exit seconds `out[1] < out[2] < ... < out[n]` are recorded, without bag tags.
- Bags can pass each other, but each stays **at least `a` and at most `b` seconds**.
- An **explanation** gives every entry its own exit reading (each used once) with every stay from `a` to `b` seconds.

**For every entry `i`, find the smallest and largest index `j` such that some explanation gives `out[j]` to entry `i`.** If there is no explanation, the answer is just `-1`.

Write the function `possibleReadings(n, a, b, in, out)` (in Python and C: `possible_readings`). It returns the two lists of indexes, or says that there is no explanation.
