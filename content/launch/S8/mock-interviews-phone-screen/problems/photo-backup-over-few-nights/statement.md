**Find the smallest night cap that gets all videos uploaded within `d` nights.** If it cannot be done with any cap, print `-1`.

- There are `n` videos, to be uploaded **in the order they were recorded**.
- Video `i` has size `size[i]` MB and cannot be cut.
- Each night uploads some videos from the front of the waiting list, **at most `L` videos**, and their total size must not pass the **night cap**.
- The cap is one number, the same for every night. A night may be left empty.

Write the function `smallestCap(n, d, L, size)` (in Python and C: `smallest_cap`) that returns it.
