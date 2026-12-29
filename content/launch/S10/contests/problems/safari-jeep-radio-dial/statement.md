Find the fewest minutes to drive from camp `1` to camp `n`, counting radio dial turns.

- There are `n` camps and `m` two-way tracks. Track `i` joins `u[i]` and `v[i]`, takes `w[i]` minutes and has radio channel `c[i]`.
- On a track the radio **must** be tuned to its channel.
- The dial can be turned only at a camp. Turning from channel `x` to `y` takes `|x - y|` minutes.
- The jeep starts at camp `1` with the dial on channel `s`. The dial may end on any channel.
- Camps and tracks may be used more than once.

**Find the fewest minutes needed, or `-1` if camp `n` cannot be reached.**

Write the function `quickestDrive(n, m, s, u, v, w, c)` (in Python and C: `quickest_drive`) that returns this time.
