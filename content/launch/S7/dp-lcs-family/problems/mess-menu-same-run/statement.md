Find the longest unbroken stretch that appears in both lists.

Two lists are given, one letter for each meal, in order. The stretch must be **without a break** in both lists, and may start at a different place in each.

**Return the length of that stretch and the position where it starts in the first list.** Positions are counted from 1. If several stretches have the longest length, give the smallest starting position in the first list. If the two lists share no letter at all, the answer is `0 0`.

Write the function `sameRun(a, b)` (in Python and C: `same_run`) that returns the length and the position.
