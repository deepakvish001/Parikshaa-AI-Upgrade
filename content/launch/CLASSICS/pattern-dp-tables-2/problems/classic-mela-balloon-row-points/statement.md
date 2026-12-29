Pop all the balloons in a row in the order that gives the most points. There are `n` balloons, and balloon `i` has the colour `colour[i]`.

In one turn you choose some **neighbouring balloons of the same colour** and pop them. If you pop `k` balloons in one turn, you get `k × k` points. Then the row closes up, so the balloons on both sides of the gap become neighbours. You continue until no balloon is left.

**Find the largest total number of points you can get.**

Write the function `maxPoints(colour)` (in Python and C: `max_points`) that returns this total.
