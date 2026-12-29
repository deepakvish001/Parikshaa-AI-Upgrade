**Find the largest number of songs that an allowed block can have.** If no single song is allowed, the answer is `0`. Write the function `longestBlock(n, c, limit, a, d)` (in Python and C: `longest_block`) that returns this number.

A playlist has `n` songs in a fixed order; song `i` is by artist `a[i]` and lasts `d[i]` seconds. A **block** is songs next to each other. It is allowed only if:

- no artist has more than `c` songs in the block;
- the total length is at most `limit` seconds.
