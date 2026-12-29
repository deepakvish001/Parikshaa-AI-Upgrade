There is one ampoule of each size `1, 2, 3, 5, 8, 13, ...` millilitres; each size is the sum of the two before it. A dose uses each size at most once, and **two sizes next to each other in the list are never used together**. Every whole dose from 1 upwards can be made in exactly one way with this rule.

**For each question, count the doses from `L` to `R` millilitres that need exactly `k` ampoules.**

Write the function `countDoses(queries)` (in Python and C: `count_doses`), where each query is `L, R, k`.
