Find the longest stretch of neighbouring sacks where the sum of the `t` heaviest minus the sum of the `t` lightest is at most `d`.

- The weights are `w[1], ..., w[n]`.
- A **stretch** has at least `t` neighbouring sacks.
- The senior porter adds the `t` heaviest weights of the stretch; the junior adds the `t` lightest. The two groups are chosen separately, so in a short stretch one sack may be in both.
- The stretch is **fair** if senior's total minus junior's total is at most `d`.

**Find the number of sacks in the longest fair stretch.**

Write the function `longestFair(n, t, d, w)` (in Python and C: `longest_fair`) that returns it.
