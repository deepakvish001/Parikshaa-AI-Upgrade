**Find the time of the `k`-th overtake, as a fraction `p / q` in lowest terms. If there are fewer than `k` overtakes, the answer is `-1`.**

- There are `n` candidates. At time `0` candidate `i` already has `a_i` postal votes, then gets `b_i` votes per hour, steadily.
- So at time `t` hours the total of candidate `i` is `a_i + b_i · t` (it may be a fraction).
- An **overtake** is a pair of candidates and a time `t > 0` at which their totals become equal, after having been different. Each pair gives at most one overtake.
- Two candidates with the same `a` and the same `b` are always equal, so they give none.
- If many pairs become equal at the same time, each pair is counted separately.
- All overtakes are listed by time, smallest first.

Write the function `kthOvertake(a, b, k)` (in Python and C: `kth_overtake`).
