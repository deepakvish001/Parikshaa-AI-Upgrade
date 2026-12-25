`n` villages are joined by `n - 1` roads, and there is exactly one way between any two villages. Each road has a length in km and a type: `0` for **tar** and `1` for **mud**.

A bus route starts at any village, ends at any village, and never visits a village twice. After a mud road the bus must take a tar road: **no two mud roads in a row**.

**Find the largest total length of a route.** A route may be a single village, with length 0.

Write the function `longestRoute(n, parent, km, mud)` (in Python and C: `longest_route`) that returns it.
