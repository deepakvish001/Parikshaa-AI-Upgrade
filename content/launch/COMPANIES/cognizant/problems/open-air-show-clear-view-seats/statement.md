A village show has `n` rows of chairs with `m` chairs in each row. Row `1` is next to the stage. `height[r][c]` is the height of the person on chair `c` of row `r`, and `0` means the chair is empty.

People look at the stage a little sideways as well. So the person on chair `c` has a **clear view** only if they are **strictly taller** than every person who sits in a row in front of them (a smaller row number) on chair `c - 1`, `c` or `c + 1`. Chairs outside the grid are ignored, and people in the same row never block each other.

**Count the people who have a clear view.** Empty chairs are not counted.

Write the function `clearViews(height)` (in Python and C: `clear_views`).
