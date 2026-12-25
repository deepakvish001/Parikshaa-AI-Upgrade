A radio station has a playlist of `n` songs in a fixed order. Song `i` is by artist `a[i]` and lasts `d[i]` seconds.

The evening show plays one **block**: songs that are next to each other in the playlist. A block is allowed only if both rules hold:

- no artist has more than `c` songs in the block;
- the total length of the block is at most `limit` seconds.

**Find the largest number of songs that an allowed block can have.** If no single song is allowed, the answer is `0`.

Write the function `longestBlock(n, c, limit, a, d)` (in Python and C: `longest_block`) that returns this number.
