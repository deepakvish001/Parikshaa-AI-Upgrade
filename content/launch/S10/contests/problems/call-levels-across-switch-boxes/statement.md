An office has `n` switch boxes and `m` two-way cables. A call starts at box `1` and must reach box `n`. Each cable has a **delay** `w` and a **level** `g`.

The call has a signal level. It starts at level `0`. To go through a cable of level `g`, the signal must be at level `g` at that moment:

- **Raising** the level from `x` to a higher `g` costs `g - x` units.
- **Lowering** the level is free.

Levels can be changed at any box, before the call enters the next cable. Going through a cable costs `w` units and leaves the level at `g`.

**Find the smallest total number of units needed to bring the call from box `1` to box `n`, or `-1` if it cannot get there.** The call may pass a box or a cable more than once. The level at the end does not matter.

Write the function `cheapestCall(n, cables)` (in Python and C: `cheapest_call`) that returns this number.
