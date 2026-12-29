Cash bundles come one after another, and bundle `i` has **level** `a[i]`. Each new bundle goes on top of one pile. Then, **while the two top bundles have the same level** `v`, they are tied into one bundle of level `v + 1`. Only the two top bundles can be tied.

A **shift** is a non-empty block of consecutive bundles, and every shift starts with an empty pile.

**Add up the number of bundles left in the pile at the end of the shift, over all `n·(n+1)/2` shifts.**

Write the function `totalLeft(a)` (in Python and C: `total_left`).
