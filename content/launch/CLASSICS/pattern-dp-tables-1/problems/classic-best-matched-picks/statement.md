A cricket coach plans a practice game. He has a list `a` of form scores, one for each batter, in batting order. He also has a list `b` of ratings, one for each over, in bowling order. Any number in the two lists may be negative.

He picks some batters and **the same number** of overs, at least one of each. He may skip any of them, but he cannot change their order. The first picked batter faces the first picked over, the second faces the second, and so on. One such pair earns the product of its two numbers.

**Find the largest total that the pairs can earn.**

Write the function `bestTotal(a, b)` (in Python and C: `best_total`) that returns this total.
