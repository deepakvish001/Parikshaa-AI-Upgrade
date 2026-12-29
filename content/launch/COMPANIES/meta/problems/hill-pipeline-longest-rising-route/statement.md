`n` tanks are joined as a binary tree with root `1`. Each tank has a height `h`; a child always has a larger number than its parent. **Find the largest number of tanks on a gentle route.**

- A **route** is a walk along pipes from one tank to another that never visits a tank twice.
- It is **gentle** when **every step goes to a tank whose height is greater by at least `1` and at most `d`**.
- A route may first move towards the root and then away from it, or do only one of the two; only the heights must keep rising.
- A route of one tank is gentle.

Write the function `longestRoute(n, d, height, left, right)` (in Python and C: `longest_route`). A missing child is `0`.
