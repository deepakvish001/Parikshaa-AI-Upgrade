A phone company has its billing office at the point `(0, 0)` of a flat city. A camera sits in a window there, at ground level. Around it stand `n` antenna masts, no two at the same point. A mast is a very thin vertical pole at the point `(x, y)`, with its top at height `h`.

The camera can turn to every side. It sees the **top** of a mast if the straight line from the camera to that top is free. Only a mast that stands in **exactly the same direction** and **closer** to the office can block it. Such a mast blocks the line if it reaches the line or goes above it. So a top that the line only just touches is hidden. A mast whose own top is hidden still blocks the view behind it.

**Count the masts whose top the camera can see.**

Write the function `visibleTops(masts)` (in Python and C: `visible_tops`) that returns this count.
