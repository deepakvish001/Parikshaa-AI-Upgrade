A festival procession walks in one line, written as a string `s`, one small letter per group. The organiser gives a list of blocks `p`, to be filled from front to back:

- a small letter is a block of exactly that one group;
- `?` is a block of any one group;
- `*` is a block of any number of neighbouring groups, also none.

Every group must be in exactly one block, and the blocks keep their order. **Count the ways to do this.** Two ways differ when some block gets a different set of groups. Print the count modulo `1000000007`.

Write the function `countSplits(p, s)` (in Python and C: `count_splits`).
