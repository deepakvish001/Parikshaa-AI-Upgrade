Handle `q` events on a long pipe: leaks appear, and clamps seal them.

A point is its distance in metres from the pump. There are no leaks at the start.

- `leak x`: a leak opens at point `x`. If one is already open there, nothing changes.
- `clamp x w`: a plumber walks from `x` away from the pump. At the **first open leak at or after `x`**, at point `p`, he fixes one clamp covering `p` to `p + w`, both included. All open leaks under it are sealed.

A sealed point can leak again later.

**For every `clamp`, give the point `p` and the number of leaks sealed. If there is no open leak at or after `x`, give `-1` and `0`.**

Write the function `fixLeaks(events)` (in Python and C: `fix_leaks`) that returns one pair for each clamp.
