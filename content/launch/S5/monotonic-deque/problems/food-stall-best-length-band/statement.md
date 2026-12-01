Rafiq bhai runs a chaat stall at the Sarafa night market in Indore. The market committee rents out the best corner for a block of days in a row, and Rafiq bhai wants to book it for next season. From last year's book he knows what the corner would earn him on each of the `n` days: `p[i]` rupees on day `i`. On a rainy day or a day of a strike the stall loses money, so `p[i]` can be negative.

The committee has two rules: a booking must be **at least `L` days** long, and **at most `R` days** long. Inside those limits, Rafiq bhai may book any days in a row, from day `s` to day `e`.

**Print the largest total profit, `p[s] + ... + p[e]`, of a booking that follows both rules.**

The answer can be negative: if every allowed booking loses money, print the smallest loss.

Write the function `bestStretch(p, L, R)`, which returns that largest total. In Python and C the name is `best_stretch`.
