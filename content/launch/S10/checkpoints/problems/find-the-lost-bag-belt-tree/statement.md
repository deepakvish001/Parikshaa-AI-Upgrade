A lost bag is somewhere in the belt area. The area has `n` junctions joined into a tree. Junction `1` is the baggage office, and every other junction `i` hangs from a junction `p[i]` by a belt that takes `len[i]` seconds to walk, in either direction.

Checking junction `i` takes `check[i]` seconds. From past records, the bag is at junction `i` in `weight[i]` cases out of all cases.

A tracer starts at the office at second 0. **The first time she reaches a junction, she checks it before doing anything else.** Airport rules add one thing: once she walks down a belt from `p[i]` to `i`, she may walk back up only after `i` and every junction hanging below it are checked. She chooses the order of the belts at every junction.

The **found time** `found[i]` of junction `i` is the second at which its check ends. **Find the smallest possible value of the sum of `weight[i] × found[i]` over all junctions.**

Write the function `leastTotal(n, weight, check, parent, len)` (in Python and C: `least_total`).
