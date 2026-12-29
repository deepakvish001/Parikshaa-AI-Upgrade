You are given a club's total runs on `n` match days, `r[0], r[1], ..., r[n - 1]`, and a target `T`.

A stretch of days **next to each other**, from day `i` to day `j`, has the average `(r[i] + ... + r[j]) / (j - i + 1)`. An average **exactly** equal to `T` is good enough.

**Print the length of the longest stretch whose average is at least `T`**, or `0` if not even a single day reaches `T`.

For example, with `T = 4` and the totals `3 1 6 2 1 5`, the stretch `6 2` has an average of 4 and no longer stretch reaches 4, so the answer is `2`.

Write the function `longestStretch(r, T)` (in Python and C: `longest_stretch`), which returns the length. A season can have `100000` match days, so checking every stretch, about `5 · 10^9` of them, is too slow.
