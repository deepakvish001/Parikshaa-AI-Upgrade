Find the longest block of neighbouring sacks that can be moved in one round.

- There are `n` sacks in a row. Sack `i` weighs `w[i]` kg.
- **At most one** sack of the block may be carried on the head, and only if it weighs at most `h` kg.
- All other sacks of the block go on a cart. Their total weight must be at most `c` kg.

**Find the largest number of sacks in such a block, and where it starts.** If several blocks have the largest size, take the one that starts first.

Write the function `longestLoad(n, c, h, w)` (in Python and C: `longest_load`) that returns the size and the start.
