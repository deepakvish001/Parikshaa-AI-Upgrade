The station master has a festival bonus of `money` rupees for `n` coolies. Coolie `i` carried `bags[i]` bags this year. Let `total` be the sum of all bags. The fair share of coolie `i` is `money × bags[i] / total` rupees, which may not be a whole number.

Only whole rupees are paid. First every coolie gets the fair share **rounded down**. Some rupees are then left over. They go **one each** to the coolies whose dropped fraction is the largest. If two dropped fractions are exactly equal, the coolie who comes earlier in the list is served first.

**Find how many rupees each coolie gets.**

Write the function `shareBonus(money, bags)` (in Python and C: `share_bonus`) that returns the `n` payments in the order of the list.
