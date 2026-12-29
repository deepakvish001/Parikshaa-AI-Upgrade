Find the heaviest load `x` with which a porter can still serve `k` shops within time `T`.

- `n` stalls and `m` two-way lanes. The porter starts at stall `1`.
- Lane `j` joins `u[j]` and `v[j]`, takes `len[j]` minutes, and allows a head load of weight at most `cap[j]`.
- There are `s` shops at different stalls. The porter must serve **any `k` of them**, one at a time: walk from stall `1` to the shop carrying weight `x`, then walk back to stall `1` empty.
- **With the load only lanes with `cap ≥ x` may be used. Without it every lane may be used.**
- Total walking time must be at most `T`.

**Find the largest whole number `x ≥ 1` for which this is possible.** If even `x = 1` fails, the answer is `-1`.

Write the function `largestLoad(n, k, T, shops, lanes)` (in Python and C: `largest_load`), where each lane is `u, v, len, cap`.
