A hospital pharmacy keeps one ampoule of each size `1, 2, 3, 5, 8, 13, ...` millilitres. Each size is the sum of the two sizes before it.

A nurse makes a dose with a rule: each size is used at most once, and **two sizes that are next to each other in the list are never used together**. It is a known fact that every whole dose from 1 upwards can be made in exactly one way with this rule.

**For each question, count the doses from `L` to `R` millilitres that need exactly `k` ampoules.**

Write the function `countDoses(queries)` (in Python and C: `count_doses`), where each query is `L, R, k`.
