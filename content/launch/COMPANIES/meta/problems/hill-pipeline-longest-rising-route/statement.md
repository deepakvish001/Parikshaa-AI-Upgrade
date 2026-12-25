A hill village has `n` water tanks joined by pipes in the shape of a binary tree. Tank `1` is the root. Each tank has a height `h`, and at most one left child and one right child. A child always has a larger number than its parent.

An inspector picks a **route**: a walk along pipes from one tank to another that never visits a tank twice. The route is **gentle** when **every step goes to a tank whose height is greater by at least `1` and at most `d`**. In the tree, the route may first move towards the root and then away from it, or do only one of the two; only the heights must keep rising. A route of one tank is gentle.

**Find the largest number of tanks on a gentle route.**

Write the function `longestRoute(n, d, height, left, right)` (in Python and C: `longest_route`). A missing child is `0`.
