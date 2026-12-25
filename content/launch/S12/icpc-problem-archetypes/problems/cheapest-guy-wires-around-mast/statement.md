The mast of a new crane stands at the point `(0, 0)`. The yard has `n` anchor points where a guy wire can be tied. Anchor `i` is at `(x[i], y[i])` and using it costs `c[i]`.

The mast is **safe** only if it cannot lean in any horizontal direction. This is true exactly when the point `(0, 0)` lies **strictly inside** the convex hull of the chosen anchors, not on its boundary. You may choose **any number** of anchors.

**Find the smallest total cost of a set of anchors that makes the mast safe, or `-1` if no set does.**

Write the function `cheapestAnchors(xs, ys, costs)` (in Python and C: `cheapest_anchors`).
