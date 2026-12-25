A safari park has `n` camps and `m` two-way jeep tracks. Track `i` joins camps `u[i]` and `v[i]`, takes `w[i]` minutes to drive, and is covered by radio channel `c[i]`.

The rule of the park: while the jeep is on a track, its radio **must** be tuned to that track's channel. The dial can be turned only while the jeep is standing at a camp. Turning it from channel `x` to channel `y` takes `|x - y|` minutes.

The jeep starts at camp `1` with the dial on channel `s`. It must reach camp `n`; the dial may end on any channel. Camps and tracks may be used more than once.

**Find the fewest minutes needed, or `-1` if camp `n` cannot be reached.**

Write the function `quickestDrive(n, m, s, u, v, w, c)` (in Python and C: `quickest_drive`) that returns this time.
