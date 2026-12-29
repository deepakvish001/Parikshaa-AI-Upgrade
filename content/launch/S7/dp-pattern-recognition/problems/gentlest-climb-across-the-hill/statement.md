Find a right-and-down path across a height map with the smallest total climb.

The map is a grid with `r` rows and `c` columns, and `h[i][j]` is the height of each square. You start at the top left square and must reach the bottom right one. Each step goes one square **right** or one square **down**.

A step up costs as much effort as the rise in height. A step down or on level ground costs nothing.

**Return the smallest total effort.**

Write the function `leastClimb(h)` (in Python and C: `least_climb`) that returns it.
