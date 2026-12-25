A farm cooperative has `n` bags of fertiliser. There are `m` nutrients, numbered `0` to `m - 1`. Bag `i` is written as a number `a[i]`: bit `j` of it is `1` when the bag has nutrient `j`.

A farmer picks **any non-empty group of bags**. The **base** of the group is the set of nutrients that **every** bag in it has. The base may be empty.

**Count how many different bases can be made.** Two groups with the same base count once.

Write the function `countBases(m, a)` (in Python and C: `count_bases`) that returns this count.
