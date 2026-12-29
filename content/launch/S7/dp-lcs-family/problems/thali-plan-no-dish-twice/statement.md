Find the highest-scoring common subsequence of two lists that never has the same letter twice in a row.

Two lists of dishes are given, one letter for each dish. A **shared plan** is a set of dishes that appear in both lists in the same order. Other dishes may come in between.

- Every dish has a taste score, and the score of a plan is the sum of the scores of its dishes.
- **The plan must never have the same dish twice in a row.**

**Return the largest score of such a plan.** If no dish is in both lists, the answer is `0`.

Write the function `variedPlan(score, a, b)` (in Python and C: `varied_plan`), where `score` has 26 numbers for the dishes `a` to `z`.
