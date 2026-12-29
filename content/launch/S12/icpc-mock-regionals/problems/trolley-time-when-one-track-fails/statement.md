**For every track `i = 1 ... m`, find the least time from bay `1` to bay `n` when track `i` alone is shut.** Print `-1` for a track if bay `n` cannot be reached without it.

- There are `n` bays joined by `m` tracks.
- Track `i` joins bays `u_i` and `v_i`, can be used in both directions and takes `w_i` seconds.
- Two bays may be joined by more than one track.
- The trolley knows which track is shut before it starts.

Write the function `detourTimes(n, edges)` (in Python and C: `detour_times`), where `edges` holds the triples `(u, v, w)`.
