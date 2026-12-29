`n` smiths form a tree: smith `1` is the root, and every other smith `i` learnt from a teacher `boss[i]` with a smaller number. Each smith forges exactly one horseshoe size, `size[i]`; several may forge the same size.

The **team** of a smith is the smith, their pupils, their pupils' pupils, and so on.

A team can fill a **run** `x, x+1, ..., y` if every size in it is forged by some smith of the team. Its length is `y - x + 1`.

**For every smith, find the length of the longest run their team can fill.**

Write the function `longestRuns(n, boss, size)` (in Python and C: `longest_runs`) that returns these `n` lengths.
