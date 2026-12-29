Pick equally many numbers from two lists, keeping their order, so that the sum of the pairwise products is as large as possible.

- `a` has one form score for each batter, in batting order.
- `b` has one rating for each over, in bowling order.
- Any number in the two lists may be negative.

You pick some batters and **the same number** of overs, at least one of each. You may skip any of them, but you cannot change their order. The first picked batter faces the first picked over, the second faces the second, and so on. One such pair earns the product of its two numbers.

**Find the largest total that the pairs can earn.**

Write the function `bestTotal(a, b)` (in Python and C: `best_total`) that returns this total.
