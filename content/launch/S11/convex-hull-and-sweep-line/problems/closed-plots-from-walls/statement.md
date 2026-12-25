A survey map shows `n` straight walls. Each wall runs exactly **east-west or north-south**, from `(x1, y1)` to `(x2, y2)`. Two walls of the same direction never share a point. An east-west wall and a north-south wall may cross, touch at one end, or meet at a corner.

A **closed plot** is a piece of land that is completely shut in by walls: you cannot walk from it to far away without crossing a wall. A wall that sticks into a plot does not cut it in two. Walls standing inside a plot without reaching its sides make their own smaller plots, and the land around them is still one plot.

**Find the number of closed plots.**

Write the function `closedPlots(x1, y1, x2, y2)` (in Python and C: `closed_plots`) that returns this number.
