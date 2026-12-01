For a big wedding in Jodhpur, the tent house has put up `n` **shamianas** in a row along the road. Seen from the side, shamiana `i` is a flat roof at height `h[i]` that covers the road from position `l[i]` to position `r[i]`: every point `x` with `l[i] ≤ x < r[i]`. Shamianas can overlap, and a tall one can stand over a low one.

The decorator wants to hang one long string of lights along the **outline** of the roofs: at every point of the road, at the height of the **highest** roof above it, or on the ground (height `0`) where there is no roof.

The outline is described by its **key points**: the positions where its height **changes**. A key point `x h` means that from position `x` onwards the outline is at height `h`, until the next key point.

**Print the number of key points, and then the key points from left to right, one per line.** The last key point always has height `0`. A position where the height does not change is not a key point, even if a roof starts or ends there.

For example, with the shamianas `1 5 3`, `2 4 6`, `6 8 2` and `7 9 2`, the outline is at height 3 from 1, rises to 6 at 2, falls to 3 at 4 and to 0 at 5, rises to 2 at 6, and falls to 0 at 9. At 7 and 8 the height stays 2, so they are not key points.

Write the function `roofOutline(tents)`, which returns the key points. In Python and C the name is `roof_outline`. With up to `100000` shamianas, looking at every shamiana for every position is far too slow.
