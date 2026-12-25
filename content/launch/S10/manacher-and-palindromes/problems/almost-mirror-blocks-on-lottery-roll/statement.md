A lottery prints a long roll of letters `s`. A **block** is a group of neighbouring letters. The lottery forgives one misprint.

In a block of length `L`, pair the 1st letter with the `L`-th, the 2nd with the `(L-1)`-th, and so on; a middle letter has no partner. A block is **almost lucky** if **at most one pair** has two different letters.

**Count the almost lucky blocks of the roll.** Blocks at different places are counted separately, even if their letters are the same.

Write the function `almostLucky(s)` (in Python and C: `almost_lucky`) that returns the count.
