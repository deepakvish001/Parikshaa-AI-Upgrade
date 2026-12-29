Split a convex polygon into triangles so that the total price is as small as possible.

The polygon is a flat roof with one pole at each of its `n` corners. A number is painted on every pole. The list `w` holds these numbers, going once around the roof.

Straight ropes are tied between poles. Ropes never cross, and they are added until the whole roof is split into triangles. Each triangle gets one piece of cloth. **The price of a piece is the product of the three numbers on its corner poles.**

**Find the smallest total price of all the pieces.**

Write the function `smallestBill(w)` (in Python and C: `smallest_bill`) that returns this total.
