For sports day a school places `k` flags, evenly spaced, between the metre marks `start` and `end`.

- If `loop` is `0`, the path is straight: one flag stands at `start`, one at `end`, and the rest divide the path into equal gaps.
- If `loop` is `1`, the path is a ring that leaves `start` and returns to it at the `end` mark. A flag stands at `start`, and **no flag is put at `end`**, because it is the same place. The `k` gaps round the ring are all equal.

**Write `flag_spots(start, end, k, loop)`.** Return a `float64` array of the `k` positions, from `start` onwards.

The program around your function prints the positions.
