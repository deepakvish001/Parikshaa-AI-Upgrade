Split the sacks into trips so that the heaviest trip is as light as possible.

- `n` sacks must be moved **in the given order**. Sack `i` weighs `w[i]` kg. Each trip takes the next few sacks.
- A trip must carry **at least `a` and at most `b` sacks**.
- At most `k` trips may be made to move all the sacks.
- The strain of a plan is the weight of its heaviest trip.

**Find the smallest possible strain.** If no plan follows the rules, the answer is `-1`.

Write the function `lightestLimit(n, k, a, b, w)` (in Python and C: `lightest_limit`) that returns it.
