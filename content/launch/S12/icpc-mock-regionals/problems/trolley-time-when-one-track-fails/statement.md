A factory has `n` bays joined by `m` trolley tracks. Track `i` joins bays `u_i` and `v_i`, can be used in both directions and takes `w_i` seconds. Two bays may be joined by more than one track.

A trolley must go from bay `1` to bay `n` in the least time. Any one track may fail on a shift, and the trolley knows this before it starts.

**For every track `i = 1 ... m`, find the least time from bay `1` to bay `n` when track `i` alone is shut.** Print `-1` for a track if bay `n` cannot be reached without it.

Write the function `detourTimes(n, edges)` (in Python and C: `detour_times`), where `edges` holds the triples `(u, v, w)`.
