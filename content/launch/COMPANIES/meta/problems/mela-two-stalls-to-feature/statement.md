`n` food stalls stand in a row, numbered `1` to `n`. Stall `i` has `rating[i]` (it can be negative) and food kind `kind[i]`. **Find the largest score of a pair `i < j` and the pair that gets it.**

- The two stalls have **different** kinds of food.
- `j - i ≥ g`.
- The score is `rating[i] + rating[j] - c × (j - i)`.
- If several pairs have the largest score, take the smallest `j`; among those, the smallest `i`.
- If no pair follows the rules, print `NONE`.

Write the function `bestPair(n, g, c, rating, kind)` (in Python and C: `best_pair`).
