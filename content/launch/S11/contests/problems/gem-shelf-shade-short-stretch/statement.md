Meher runs a gem shop. Her gems stand in one row, and gem `i` has a shade code `a[i]`. When she puts some gems together under her lamp, the lamp shows the **XOR** of their codes.

A customer wants the lamp to show exactly the code `t`. Meher will pull out one unbroken stretch of the row, gems `l` to `r`. From that stretch she may choose **any** gems (they need not be next to each other) and put them under the lamp.

**Find the length of the shortest stretch from which the code `t` can be made, and the position where that stretch starts.** If several shortest stretches work, take the one that starts first. If no stretch works, the answer is `-1`.

Write the function `shortestStretch(n, t, a)` (in Python and C: `shortest_stretch`) that returns the length and the start.
