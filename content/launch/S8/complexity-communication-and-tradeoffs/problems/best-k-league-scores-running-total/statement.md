After each new score, give the sum of the `k` highest scores so far.

A player's **season rating** is the sum of the player's `k` highest match scores so far. If the player has played fewer than `k` matches, it is the sum of all of them.

The scores arrive one by one, after each match. Think about how little you need to remember.

**Return the season rating after every match.**

Write the function `bestTotals(scores, k)` (in Python and C: `best_totals`) that returns one rating per match.
