Count the good ways to split `n` animals into a small van and a big van by a weight limit.

- Animal `i` weighs `w_i` kilos. You pick a limit `T`. Animals with `w_i ≤ T` go into the small van, all others into the big van.
- There are `m` pairs of animals that must not be separated.
- A limit is **good** if both vans get at least one animal and every pair travels in the same van.
- Two limits are the same **way** if they put the same animals into the small van.

Write the function `splitWays(w, a, b)` (in Python and C: `split_ways`), where pair `j` is animals `a[j]` and `b[j]`. **Return the number of different good ways, and the smallest difference between the numbers of animals in the two vans among them.** If there is no good way, the difference is `-1`.
