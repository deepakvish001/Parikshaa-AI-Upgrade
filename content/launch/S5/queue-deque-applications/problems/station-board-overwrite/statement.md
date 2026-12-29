A board's memory has exactly `n` slots in a ring. Process `q` commands:

- `A x`: store train `x` as the newest number. If `n` are stored, the **oldest** is overwritten and lost;
- `D`: remove the oldest number. The answer is that number, or `EMPTY`;
- `G k`: look at the `k`-th oldest (`k = 1` is the oldest) without removing it. The answer is it, or `NONE` if fewer than `k` are stored.

**Print the answer to every `D` and `G`. At the end, print all stored numbers from oldest to newest, or `EMPTY`.**

Build a circular buffer: an array `slots` of size `n`, the slot `front` of the oldest, and the count `count`. Write `addNumber(x)`, `dropOldest()` (removes and returns the oldest, or `-1`) and `kthOldest(k)` (returns it, or `-1`). In Python and C the names are `add_number`, `drop_oldest` and `kth_oldest`. Train numbers are at least 1, so `-1` is never a real number. Every command must be `O(1)`: do not shift the array.
