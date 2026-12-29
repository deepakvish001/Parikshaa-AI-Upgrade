Count the people with a clear view. There are `n` rows of `m` chairs, row `1` next to the stage. `height[r][c]` is the height of the person on chair `c` of row `r`; `0` means empty.

The person on chair `c` has a **clear view** only if they are **strictly taller** than every person who sits in a row in front of them (a smaller row number) on chair `c - 1`, `c` or `c + 1`. Chairs outside the grid are ignored, and people in the same row never block each other.

**Count the people who have a clear view**, not empty chairs.

Write the function `clearViews(height)` (in Python and C: `clear_views`).
