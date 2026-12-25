A teller receives cash bundles one after another. Bundle `i` has **level** `a[i]`. She puts each new bundle on top of a single pile. Then, **as long as the two top bundles of the pile have the same level** `v`, she ties them into one bundle of level `v + 1`. Only the two top bundles can ever be tied.

A **shift** is a non-empty block of consecutive bundles. Every shift starts with an empty pile.

**Add up the number of bundles left in the pile at the end of the shift, over all `n·(n+1)/2` shifts.**

Write the function `totalLeft(a)` (in Python and C: `total_left`).
