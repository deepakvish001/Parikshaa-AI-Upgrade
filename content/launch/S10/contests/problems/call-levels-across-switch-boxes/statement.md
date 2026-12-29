Find the smallest number of units needed to bring a call from box `1` to box `n`.

There are `n` switch boxes and `m` two-way cables. Each cable has a **delay** `w` and a **level** `g`. The call has a signal level that starts at `0`. To go through a cable of level `g`, the signal must be at level `g`:

- **Raising** the level from `x` to a higher `g` costs `g - x` units.
- **Lowering** it is free.

Levels can be changed at any box, before the call enters the next cable. Going through a cable costs `w` units and leaves the level at `g`.

**Return the smallest total number of units, or `-1` if the call cannot reach box `n`.** The call may pass a box or a cable more than once. The level at the end does not matter.

Write the function `cheapestCall(n, cables)` (in Python and C: `cheapest_call`).
