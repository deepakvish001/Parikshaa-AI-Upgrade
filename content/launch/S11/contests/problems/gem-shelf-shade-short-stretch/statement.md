Gems stand in a row, and gem `i` has a shade code `a[i]`. Gems put together under a lamp show the **XOR** of their codes.

The lamp must show exactly the code `t`. You take one unbroken stretch of the row, gems `l` to `r`, and from it choose **any** gems (they need not be next to each other).

**Find the length of the shortest stretch from which the code `t` can be made, and the position where that stretch starts.** If several shortest stretches work, take the one that starts first. If no stretch works, the answer is `-1`.

Write the function `shortestStretch(n, t, a)` (in Python and C: `shortest_stretch`) that returns the length and the start.
