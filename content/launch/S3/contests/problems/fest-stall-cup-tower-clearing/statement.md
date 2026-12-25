A stall at the college fest has a game with numbered cups. You put cups one by one on top of a tower, which is empty at the start. The `i`-th cup has the number `a[i]` on it.

There is one rule. **As soon as the top `v` cups of the tower all have the number `v`, the stall keeper takes those `v` cups away.** This happens right after a cup is put, before the next one. Cups that were under them are on top again, and they can be part of a later group.

**Find which cups are still in the tower after all `n` cups are put.**

Write the function `cupsLeft(a)` (in Python and C: `cups_left`) that returns the numbers from the bottom to the top.
