A forklift at the loading bay has to build one stack out of exactly `n` crates. The stack is a set of rows, one above another.

The safety sheet says:

- the stack has **at least 2 rows**;
- the top row has **at least `m` crates**;
- every row has exactly `d` crates **more** than the row just above it.

**Count the different stacks that use all `n` crates.** Two stacks are different if their number of rows or their top row differs.

Write the function `countStacks(n, d, m)` (in Python and C: `count_stacks`).
