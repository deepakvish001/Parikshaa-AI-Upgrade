Find the common subsequence of two strings whose letters have the largest total price.

Two diaries list crops, one letter for each crop, season after season. A **shared plan** is a list of crops that appears in both diaries in the same order. Other crops may come in between.

Each crop letter has a fixed price, and the plan is paid the sum of the prices of its crops. Each diary entry can be used at most once.

**Return the largest payment for a shared plan.** If no crop is in both diaries, the payment is `0`.

Write the function `bestShared(price, a, b)` (in Python and C: `best_shared`), where `price` has 26 numbers for the letters `a` to `z`.
