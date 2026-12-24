A railway office lists `n` station codes. A board shows them as branching paths: codes share one path while their letters are the same from the start, and split at the first different letter.

For a position `d`, count the **different beginnings of length `d`**: the different strings made by the first `d` letters of codes that have at least `d` letters.

**Find the position with the largest count, and that count.** If several positions have the same largest count, take the smallest position.

Write the function `widestPosition(codes)` (in Python and C: `widest_position`) that returns the position and the count.
