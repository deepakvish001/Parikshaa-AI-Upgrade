**For every party `j` from `1` to `k`, count the pairs of different villages that can still reach each other when all roads of party `j` are closed.** A pair is unordered: villages 1 and 2 are counted once.

- There are `n` villages and `m` two-way roads.
- Road `i` joins villages `u_i` and `v_i`, and belongs to party `g_i`.
- Only one party strikes at a time. All other roads stay open.

Write the function `openPairs(n, k, roads)` (in Python and C: `open_pairs`) that returns the `k` counts.
