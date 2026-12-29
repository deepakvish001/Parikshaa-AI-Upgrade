For every group of neighbouring travellers, find when a single officer would finish them, and add all these times.

- There are `n` travellers in arrival order. Traveller `i` arrives at minute `a_i` and needs `b_i` minutes. Arrival minutes never go down.
- The officer serves one at a time, in order, starting once the traveller has arrived and earlier ones are done.
- For a group `l, l+1, ..., r`, imagine **only these travellers come**, at their own minutes.

**Find the sum of the finishing minutes over all groups with `1 ≤ l ≤ r ≤ n`, modulo `1000000007`.**

Write the function `finishSum(arrive, need)` (in Python and C: `finish_sum`).
