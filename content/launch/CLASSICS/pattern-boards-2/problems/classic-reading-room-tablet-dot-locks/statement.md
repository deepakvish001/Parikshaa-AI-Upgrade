The tablet in a library reading room is locked with a pattern on a 3 by 3 grid of dots, numbered like this:

```
1 2 3
4 5 6
7 8 9
```

A pattern is a sequence of **different** dots joined by straight lines. A line may join any two dots, with one rule: if the line passes exactly over the middle of another dot, that dot **must already be in the pattern**. So `1 → 3` is not allowed at the start, because it passes over `2`, but `2 → 1 → 3` is allowed. A line such as `1 → 6` passes over no dot.

The length of a pattern is its number of dots. Two patterns differ if their sequences differ.

**For each question `m n`, count the patterns whose length is between `m` and `n`, both included.** Write the function `countPatterns(m, n)` (in Python and C: `count_patterns`). It is called once for every question.
