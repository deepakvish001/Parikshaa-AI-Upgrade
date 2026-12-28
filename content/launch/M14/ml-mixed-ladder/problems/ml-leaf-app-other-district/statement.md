An app looks at a leaf photo and gives a chance for each of `k` illnesses. It learned this in a district where illness $j$ made up a part $o_j$ of all sick leaves, and its chances are right **for that district**. Now it is used in another district. There a leaf with illness $j$ looks just like a leaf with illness $j$ at home, but the illnesses are **not equally common** any more. Nobody has checked the new leaves; we only have the app's chances for `n` of them.

For any guess $r$ of the new rates, the chances of a leaf can be **corrected**: they become the right chances for a district with rates $r$. You have to work out how.

Find the new rates in `rounds` rounds:

- The first guess is the old rates `old`.
- In each round, correct the app's chances of every leaf for the present guess. The new guess for illness $j$ is the mean over all `n` leaves of its corrected chance.

Then correct the app's chances once more, for the final rates, and choose a spray for each leaf. `cost[s][j]` is the loss in rupees when spray `s` is used on a leaf with illness `j`. Choose the spray with the **smallest expected loss**. Losses that differ by less than `0.000000001` count as equal; then the smallest spray number wins.

**Write `move_app(chance, old, cost, rounds)`.** `chance` has shape `(n, k)`, `old` has shape `(k,)` and `cost` has shape `(q, k)` for `q` sprays. Return the final rates, the `n` chosen sprays and the total expected loss of the chosen sprays over all leaves.

A row of `chance` may add up to slightly more or less than 1 because of rounding; corrected chances always add up to 1. Do not change the inputs. The program around your function reads the cases and prints the results.
