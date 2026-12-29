There are `n` tents along a road. Tent `i` is a flat roof at height `h[i]` over every point `x` with `l[i] ≤ x < r[i]`. Tents can overlap.

The **outline** is, at every point of the road, the height of the **highest** roof above it, or `0` where there is no roof. Its **key points** are the positions where the height **changes**: a key point `x h` means that from `x` on the outline is at height `h`, until the next key point.

**Print the number of key points, then the key points from left to right, one per line.** The last one always has height `0`. A position where the height does not change is not a key point, even if a roof starts or ends there.

For example, with the tents `1 5 3`, `2 4 6`, `6 8 2` and `7 9 2`, the outline is at 3 from 1, rises to 6 at 2, falls to 3 at 4 and to 0 at 5, rises to 2 at 6, and falls to 0 at 9. At 7 and 8 it stays 2, so they are not key points.

Write the function `roofOutline(tents)` (in Python and C: `roof_outline`), which returns the key points. With up to `100000` tents, looking at every tent for every position is far too slow.
