Count the masts whose top a camera at `(0, 0)` can see.

- The camera is at ground level. There are `n` masts, no two at the same point.
- A mast is a very thin vertical pole at point `(x, y)` with its top at height `h`.
- The camera sees a **top** if the straight line from the camera to that top is free.
- Only a mast in **exactly the same direction** and **closer** can block it. It blocks if it reaches that line or goes above it, so a top the line only just touches is hidden.
- A mast whose own top is hidden still blocks the view behind it.

**Count the masts whose top the camera can see.**

Write the function `visibleTops(masts)` (in Python and C: `visible_tops`) that returns this count.
