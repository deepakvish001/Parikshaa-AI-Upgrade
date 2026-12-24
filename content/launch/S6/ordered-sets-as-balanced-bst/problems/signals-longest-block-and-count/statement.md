A railway line runs from kilometre `0` to kilometre `len`. There is a station signal at each of these two ends, and they are never removed. Between them, the signal team fits and removes more signals.

A **block** is the piece of line between two signals that are next to each other. Its length is the distance between them.

There are `q` changes. `add x` fits a signal at kilometre `x`, where there is none. `remove x` takes away the signal that is at kilometre `x`.

**After every change, give the length of the longest block and the number of blocks that have this length.**

Write the function `longestBlocks(len, changes)` (in Python and C: `longest_blocks`) that returns one pair for each change.
