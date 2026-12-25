An old cinema in Lucknow is repairing a film reel. The reel has `n` frames in a row, numbered `1` to `n`, and each frame has a **colour**.

The editor cuts out `q` frames one after another. After a cut, the two pieces are joined, so the frame before and the frame after the removed one become neighbours. Frame numbers never change.

**After every cut, count the pairs of neighbouring frames that have the same colour.**

Write the function `matchingJoins(colour, cuts)` (in Python and C: `matching_joins`) that returns the `q` counts.
