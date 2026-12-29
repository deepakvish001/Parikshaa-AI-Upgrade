**A message `s` arrived after one non-empty block of the original was sent twice in a row. Count the different possible original messages.**

- For example, the original `abcd` can arrive as `abcbcd`.
- The doubling happened exactly once.
- An original counts once, even if several choices of the block lead to it.

Write the function `countOriginals(s)` (in Python and C: `count_originals`) that returns this number.
