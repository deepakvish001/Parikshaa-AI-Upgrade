For every possible desk position, find the fewest steps an attendant needs to visit all waiting passengers.

- The terminal is a tree of `n` places and `n - 1` corridors. Passengers wait at `k` places.
- The attendant starts at the desk and must visit **every** waiting place. They may stop anywhere. One corridor is one step.
- **At most once** they may use the lift: in zero steps, from where they are to **any place already visited**, desk included.

**For every place `s` from `1` to `n`, find the fewest steps if the desk is at `s`.**

Write the function `leastWalk(n, edges, waiting)` (in Python and C: `least_walk`) that returns the `n` answers.
