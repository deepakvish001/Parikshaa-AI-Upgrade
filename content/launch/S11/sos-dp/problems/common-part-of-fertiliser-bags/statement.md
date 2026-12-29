There are `n` bags and `m` nutrients, numbered `0` to `m - 1`; bit `j` of `a[i]` is `1` when bag `i` has nutrient `j`. The **base** of a **non-empty group of bags** is the set of nutrients that **every** bag in it has.

**Count how many different bases can be made.** The base may be empty. Two groups with the same base count once.

Write the function `countBases(m, a)` (in Python and C: `count_bases`) that returns this count.
