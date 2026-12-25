An observatory has `n` relay stations that form a tree with station `1` at the top. Every station `i > 1` sends its data to one parent station. Station `i` has logged one star, with catalogue number `c_i`.

The **archive** of station `v` is the set of all numbers logged at `v` and at every station below it. The same number logged twice is in the set only once.

A **run** is a group of numbers `x, x+1, …, x+len-1` that are all in the archive. Its length is `len`.

**For every station `v`, find the length of the longest run in its archive.**

Write the function `longestRuns(n, parent, c)` (in Python and C: `longest_runs`) that returns the `n` lengths.
