**Find the total area of floor that two or more cameras see.**

- There are `n` cameras. Camera `i` sees an upright rectangle of the floor, from `x1` to `x2` across and from `y1` to `y2` along. All sides are parallel to the walls.
- A spot counts only when **at least two** cameras see it.
- Each spot is counted once, even if five cameras see it.
- Touching edges add no area.

Write the function `seenTwice(cameras)` (in Python and C: `seen_twice`), where each camera is `x1 y1 x2 y2`.
