A phone must back up `n` videos, **in the order they were recorded**, within `d` nights. Video `i` has size `size[i]` MB and cannot be cut.

Each night the phone uploads some videos from the front of the waiting list. It can upload **at most `L` videos** in a night, and their total size must not pass the **night cap**. The cap is one number, the same for every night. A night may be left empty.

**Find the smallest night cap that gets all videos uploaded within `d` nights.** If it cannot be done with any cap, print `-1`.

Write the function `smallestCap(n, d, L, size)` (in Python and C: `smallest_cap`) that returns it.
