**Find how many homes are served and how many drums stay in the tanker.**

- A water tanker brings `w` drums.
- Each home's need is in a tree: smaller needs on the **left** and larger ones on the **right**. All are different.
- Homes are served from the **smallest need upwards**. A home gets its full need or nothing.
- The driver stops at the first home whose need is more than the water left.

Write `homesServed(n, val, left, right, w)` (in Python and C: `homes_served`) that returns both numbers.
