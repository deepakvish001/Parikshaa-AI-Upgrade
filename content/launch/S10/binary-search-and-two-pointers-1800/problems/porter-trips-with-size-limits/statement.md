A porter has to move `n` sacks into the godown, **in the given order**. Sack `i` weighs `w[i]` kg. Each trip takes the next few sacks of the row.

The contractor has two rules. A trip must carry **at least `a` and at most `b` sacks**. And the porter may make **at most `k` trips** to move all the sacks.

The strain of a plan is the weight of its heaviest trip. **Find the smallest possible strain.** If no plan follows both rules, the answer is `-1`.

Write the function `lightestLimit(n, k, a, b, w)` (in Python and C: `lightest_limit`) that returns it.
