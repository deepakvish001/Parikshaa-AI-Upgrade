**Count the different stacks that use all `n` crates.**

A stack is a set of rows, one above another, such that:

- it has **at least 2 rows**;
- the top row has **at least `m` crates**;
- every row has exactly `d` crates **more** than the row just above it.

Two stacks are different if their number of rows or their top row differs.

Write the function `countStacks(n, d, m)` (in Python and C: `count_stacks`).
