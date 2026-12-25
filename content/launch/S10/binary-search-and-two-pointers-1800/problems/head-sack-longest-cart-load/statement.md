Bhola is a porter in the vegetable mandi. `n` sacks lie in a row, and sack `i` weighs `w[i]` kg. He picks one block of **neighbouring** sacks and moves the whole block in a single round.

He may carry **at most one** sack of the block on his head, but only if that sack weighs at most `h` kg. All other sacks of the block go on his cart, and their total weight must be at most `c` kg.

**Find the largest number of sacks he can move in one round, and the position where that block starts.** If several blocks have the largest size, take the one that starts first.

Write the function `longestLoad(n, c, h, w)` (in Python and C: `longest_load`) that returns the size and the start.
