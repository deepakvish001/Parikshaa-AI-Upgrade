An apiary collects `k` kinds of honey: mustard, litchi, neem and so on. It sells one mixed jar of exactly `s` grams.

There are `n` buyers. Buyer `i` has written the recipe he would like: `w[i][j]` grams of kind `j`. Every recipe adds up to exactly `s` grams.

The apiary must choose **one** recipe for everybody. It uses a whole number of grams (0 or more) of each kind, and the total is again exactly `s`. The **complaint** of a buyer is the sum, over all kinds, of the difference between the grams he wanted and the grams in the jar.

**Find the smallest possible total complaint of all the buyers.**

Write the function `bestBlend(n, k, s, w)` (in Python and C: `best_blend`) that returns it.
