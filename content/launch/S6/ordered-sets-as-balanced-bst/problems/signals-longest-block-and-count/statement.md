After each add or remove of a signal, give the longest block length and how many blocks have it.

- A line runs from kilometre `0` to kilometre `len`. There is a signal at each end, never removed.
- A **block** is the piece between two neighbouring signals. Its length is the distance between them.
- There are `q` changes. `add x` fits a signal at kilometre `x`, where there is none. `remove x` takes away the signal at `x`.

**After every change, return the length of the longest block and the number of blocks of that length.**

Write the function `longestBlocks(len, changes)` (in Python and C: `longest_blocks`) that returns one pair for each change.
