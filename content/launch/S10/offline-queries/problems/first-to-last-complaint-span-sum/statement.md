For each question, add up the first-to-last distance of every house id seen between entries `l` and `r`.

A complaint register is a list: entry `i` is the id of the house that complained.

Look only at the entries `l` to `r`. For each house seen there, its **trouble span** is the position of its last entry minus the position of its first entry, counting only entries inside `l..r`. A house with one entry there has span `0`.

**For each question `l, r`, return the sum of the trouble spans of all houses seen in the range.**

Write the function `totalSpan(log, ls, rs)` (in Python and C: `total_span`) that returns one sum for each question.
