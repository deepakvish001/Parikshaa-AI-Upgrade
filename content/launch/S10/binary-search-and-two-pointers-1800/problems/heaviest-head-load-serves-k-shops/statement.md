The mandi has `n` stalls and `m` two-way lanes. The porter starts at stall `1`. Lane `j` joins `u[j]` and `v[j]`, takes `len[j]` minutes to walk, and can be walked with a head load of weight at most `cap[j]`.

There are `s` shops at different stalls. The porter must serve **any `k` of them**, one at a time: he walks from stall `1` to the shop with a load of weight `x` on his head, and then walks back to stall `1` with nothing on his head. **With the load he may use only lanes with `cap ≥ x`. Without it he may use every lane.** His total walking time must be at most `T`.

**Find the largest whole number `x ≥ 1` for which this is possible.** If even `x = 1` does not work, the answer is `-1`.

Write the function `largestLoad(n, k, T, shops, lanes)` (in Python and C: `largest_load`), where each lane is `u, v, len, cap`.
