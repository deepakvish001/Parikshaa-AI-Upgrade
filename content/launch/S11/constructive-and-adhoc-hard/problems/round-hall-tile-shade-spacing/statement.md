An architect is laying the border of a round hall. The border is a ring of `n` places. She has `n` tiles with shades `1, 2, ..., n`, one tile of each shade, and every place gets one tile.

The **distance** between two places is the number of steps from one to the other along the ring, going the shorter way. Places `1` and `n` are neighbours, at distance 1.

The floor looks patchy if two close tiles have close shades. So the rule is: **if two places are at a distance less than `a`, their shades must differ by at least `b`.**

**Give a shade for every place that keeps the rule, or say that it cannot be done.** Any valid ring is accepted.

Write the function `shadeRing(n, a, b)` (in Python and C: `shade_ring`) that returns the shades of places `1` to `n`, or an empty list (in C: `NULL`) if no ring is valid.
