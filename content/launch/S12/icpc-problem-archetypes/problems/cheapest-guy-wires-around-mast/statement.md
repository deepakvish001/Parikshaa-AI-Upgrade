**Choose anchors so that the mast is safe at the smallest total cost. Print that cost, or `-1` if no set makes it safe.**

- The mast stands at the point `(0, 0)`. There are `n` anchor points. Anchor `i` is at `(x[i], y[i])` and using it costs `c[i]`.
- You may choose **any number** of anchors.
- The mast is **safe** only if it cannot lean in any horizontal direction. This is true exactly when `(0, 0)` lies **strictly inside** the convex hull of the chosen anchors, not on its boundary.

Write the function `cheapestAnchors(xs, ys, costs)` (in Python and C: `cheapest_anchors`).
