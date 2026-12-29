Count the ways to split a procession `s` into the blocks of a pattern `p`, modulo `1000000007`.

- Each group is one small letter of `s`.
- In `p`, a small letter is a block of exactly that one group.
- `?` is a block of any one group.
- `*` is a block of any number of neighbouring groups, also none.
- Every group is in exactly one block, and blocks keep their order.
- Two ways differ when some block gets a different set of groups.

**Print the count modulo `1000000007`.**

Write the function `countSplits(p, s)` (in Python and C: `count_splits`).
