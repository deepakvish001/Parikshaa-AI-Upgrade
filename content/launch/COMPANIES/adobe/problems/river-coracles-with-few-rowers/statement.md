`n` villagers want to cross the river to reach the fair. Each of them takes a coracle, a small round boat, and every coracle makes **one trip only**. A coracle carries **one or two** people, and their total weight may not be more than `limit`.

Person `i` weighs `weight[i]`. `rows[i]` is `1` if that person knows how to row and `0` if not. **Every coracle must have at least one person who can row.** So someone who cannot row has to share a coracle with someone who can, and two people who cannot row may never travel together.

**Find the smallest number of coracles that takes everybody across.** If it cannot be done, the answer is `-1`.

Write the function `fewestCoracles(weight, rows, limit)` (in Python and C: `fewest_coracles`) that returns this number.
