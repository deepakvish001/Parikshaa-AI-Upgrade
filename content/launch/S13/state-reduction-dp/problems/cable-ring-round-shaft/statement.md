**Find the smallest total cost of the holes and the cable of a closed ring.** A shaft has `n` panels in a circle: `1`, `2`, and so on, and panel `n` is followed by panel `1`. Every panel can be drilled at heights `1, 2, ..., m`; a hole in panel `i` at height `h` costs `cost[i][h]`.

The cable needs **exactly one hole in every panel**. Seam `i` lies between panels `i` and `i + 1`, and seam `n` between `n` and `1`. If the holes on the two sides of seam `i` are at heights `x` and `y`, the cable there costs `bend[i] · |x - y|`.

Write `cheapestRing(n, m, bend, cost)` (in Python and C: `cheapest_ring`) that returns this number.
