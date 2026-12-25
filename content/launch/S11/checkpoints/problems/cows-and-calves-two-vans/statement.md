A rescue team must move `n` cattle out of a flooded farm in two vans: a small one and a big one. Animal `i` weighs `w_i` kilos. The team picks a weight limit `T`. Every animal with `w_i ≤ T` goes into the small van, and every other animal goes into the big van.

There are `m` pairs of animals that must not be separated, such as a mother and her calf. A limit is **good** if both vans get at least one animal and every pair travels in the same van. Two limits are the same **way** if they put the same animals into the small van.

**Find the number of different good ways, and among them the smallest possible difference between the numbers of animals in the two vans.** If there is no good way, the difference is `-1`.

Write the function `splitWays(w, a, b)` (in Python and C: `split_ways`), where pair `j` is made of animals `a[j]` and `b[j]`.
