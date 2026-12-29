**Find how many rupees each coolie gets from a bonus of `money` rupees.** There are `n` coolies, and coolie `i` carried `bags[i]` bags.

Let `total` be the sum of all bags. The fair share of coolie `i` is `money × bags[i] / total` rupees, which may not be a whole number.

- Only whole rupees are paid. First every coolie gets the fair share **rounded down**.
- The rupees left over go **one each** to the coolies whose dropped fraction is the largest.
- If two dropped fractions are exactly equal, the coolie who comes earlier in the list is served first.

Write the function `shareBonus(money, bags)` (in Python and C: `share_bonus`) that returns the `n` payments in the order of the list.
