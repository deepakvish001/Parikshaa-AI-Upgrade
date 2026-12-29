Join `n` pipes into one with the least total work.

- The pipes lie end to end, with lengths `len[i]`.
- In one step, join **two pipes next to each other**. The new pipe takes their place, and its length is their sum.
- The work of the step is the length of the **longer** of the two (either one, if equal).
- The order of the pipes cannot be changed.

**Return the least total work.**

Write the function `leastLabour(n, len)` (in Python and C: `least_labour`).
