**Find which cups are still in the tower after all `n` cups are put.**

Cups are put one by one on top of a tower, which is empty at the start. The `i`-th cup has the number `a[i]` on it.

**As soon as the top `v` cups of the tower all have the number `v`, those `v` cups are taken away.** This happens right after a cup is put, before the next one. Cups that were under them are on top again, and they can be part of a later group.

Write the function `cupsLeft(a)` (in Python and C: `cups_left`) that returns the numbers from the bottom to the top.
