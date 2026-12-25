A new mine shaft is `n` metres deep. It is lined with steel from the top to the bottom, without gaps, in **sections** that sit one below the other. The factory makes sections of every whole length from `1` to `k` metres. A section of `L` metres costs `price[L]`, and any number of each length can be bought.

The bolt holes of two neighbouring sections must line up. So **the length of each section must be a multiple of the length of the section directly above it**. Equal lengths are fine. The topmost section may have any length.

Where one section ends at depth `d` and the next one begins, the workers need a joint. It costs `rock[d]`, because the rock is different at every depth. There is no joint at depth `0` and none at depth `n`.

**Find the smallest total cost of sections and joints.** Sections of 1 metre always work, so a plan always exists.

Write the function `leastLining(n, k, price, rock)` (in Python and C: `least_lining`) that returns this cost.
