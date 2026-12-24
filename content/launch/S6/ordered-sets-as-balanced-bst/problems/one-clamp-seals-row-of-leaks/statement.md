A long water main is watched by the town. A point on it is its distance in metres from the pump. There are no known leaks at the start. Then `q` things happen:

- `leak x`: a leak is reported at point `x`. If a leak is already open there, nothing changes.
- `clamp x w`: a plumber walks from point `x` away from the pump. At the **first open leak at or after `x`**, say at point `p`, he fixes one clamp that covers every point from `p` to `p + w`, both included. All open leaks under the clamp are sealed.

A point that was sealed can leak again later.

**For every `clamp`, give the point `p` where it was fixed and the number of leaks it sealed. If there is no open leak at or after `x`, give `-1` and `0`.**

Write the function `fixLeaks(events)` (in Python and C: `fix_leaks`) that returns one pair for each clamp.
