There are `n` villages and `m` two-way roads. Road `i` joins villages `u_i` and `v_i`, and it runs through an area of party `g_i`. There are `k` parties.

When party `j` calls a strike, **all roads of party `j` are closed** for that day, and all other roads stay open. Only one party strikes at a time.

**For every party `j` from `1` to `k`, count the pairs of different villages that can still reach each other on its strike day.** A pair is unordered: villages 1 and 2 are counted once.

Write the function `openPairs(n, k, roads)` (in Python and C: `open_pairs`) that returns the `k` counts.
