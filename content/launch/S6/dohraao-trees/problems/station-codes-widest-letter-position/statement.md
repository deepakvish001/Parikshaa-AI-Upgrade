**Find the position `d` with the largest count of different beginnings, and that count.** If several positions tie, take the smallest.

- There are `n` station codes.
- For a position `d`, count the **different beginnings of length `d`**: the different strings made by the first `d` letters of codes that have at least `d` letters.

Write `widestPosition(codes)` (in Python and C: `widest_position`) that returns the position and the count.
