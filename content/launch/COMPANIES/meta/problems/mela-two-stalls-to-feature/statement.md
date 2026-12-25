A mela has `n` food stalls in one straight row, numbered `1` to `n`. Stall `i` has a rating `rating[i]` (it can be negative) and serves one kind of food, `kind[i]`.

The organisers want to print **two stalls** `i < j` on the poster. The rules are:

- the two stalls serve **different** kinds of food,
- they are at least `g` places apart, that is `j - i ≥ g`.

The score of a pair is `rating[i] + rating[j] - c × (j - i)`, because visitors lose `c` points for every place they must walk.

**Find the largest score and the pair that gets it.** If several pairs have the largest score, take the one with the smallest `j`; among those, the smallest `i`. If no pair follows the rules, print `NONE`.

Write the function `bestPair(n, g, c, rating, kind)` (in Python and C: `best_pair`).
