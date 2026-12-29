**Find the largest total length of a bus route.** A route may be a single village, with length 0.

- `n` villages are joined by `n - 1` roads, with exactly one way between any two villages.
- Each road has a length in km and a type: `0` for **tar** and `1` for **mud**.
- A route starts and ends at any village and never visits a village twice.
- **No two mud roads in a row**: after a mud road the bus must take a tar road.

Write `longestRoute(n, parent, km, mud)` (in Python and C: `longest_route`) that returns it.
