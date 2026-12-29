Find the smallest possible total complaint over all buyers, choosing one mixed jar for everybody.

- There are `k` kinds of honey and `n` buyers.
- Buyer `i` wants `w[i][j]` grams of kind `j`. Every recipe adds up to exactly `s` grams.
- The jar uses a whole number of grams (0 or more) of each kind, and its total is again exactly `s`.
- A buyer's **complaint** is the sum, over all kinds, of the difference between the grams wanted and the grams in the jar.

Write the function `bestBlend(n, k, s, w)` (in Python and C: `best_blend`). **Return the smallest total complaint.**
