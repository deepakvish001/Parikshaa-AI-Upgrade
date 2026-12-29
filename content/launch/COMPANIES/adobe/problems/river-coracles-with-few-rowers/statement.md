Take everybody across in as few boats as possible, when each boat needs someone who can row. There are `n` people, and every boat makes **one trip only**. A boat carries **one or two** people, and their total weight may not be more than `limit`.

Person `i` weighs `weight[i]`. `rows[i]` is `1` if that person can row and `0` if not. **Every boat must have at least one person who can row.** So two people who cannot row may never travel together.

**Find the smallest number of boats that takes everybody across.** If it cannot be done, the answer is `-1`.

Write the function `fewestCoracles(weight, rows, limit)` (in Python and C: `fewest_coracles`) that returns this number.
