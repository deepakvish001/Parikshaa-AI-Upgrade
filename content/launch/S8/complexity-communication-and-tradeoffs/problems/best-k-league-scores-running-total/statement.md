A sports league app gives each player a **season rating**: the sum of the player's `k` highest match scores so far. If the player has played fewer than `k` matches, it is the sum of all of them.

The scores of one player arrive one by one, after each match. The phone is small, so think about how little you need to remember.

**Find the season rating after every match.**

Write the function `bestTotals(scores, k)` (in Python and C: `best_totals`) that returns one rating per match.
