The smiths of one long street learnt their trade from each other. Smith `1` is the oldest master. Every other smith `i` learnt from one teacher `boss[i]`, whose number is smaller than `i`.

The **team** of a smith is the smith himself, his pupils, their pupils, and so on. Each smith forges exactly one horseshoe size, `size[i]`. Several smiths may forge the same size.

A team can fill a **run** `x, x+1, ..., y` if for every size in it some smith of the team forges that size. Its length is `y - x + 1`.

**For every smith, find the length of the longest run his team can fill.**

Write the function `longestRuns(n, boss, size)` (in Python and C: `longest_runs`) that returns these `n` lengths.
