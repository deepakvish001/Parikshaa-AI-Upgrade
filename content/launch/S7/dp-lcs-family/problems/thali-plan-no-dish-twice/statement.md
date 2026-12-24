Two cooks of a marriage kitchen each have a list of dishes in the order they like to cook them, one letter for each dish. The host wants a **shared plan**: dishes that appear in both lists in the same order. Other dishes may come in between. Every dish has a taste score, and the score of a plan is the sum of the scores of its dishes. The host has one more demand: **the plan must never have the same dish twice in a row**.

**Find the largest score of such a plan.** If no dish is in both lists, the answer is `0`.

Write the function `variedPlan(score, a, b)` (in Python and C: `varied_plan`), where `score` has 26 numbers for the dishes `a` to `z`.
