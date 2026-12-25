A pepper trader from Wayanad travels on a straight road with km marks. He starts at mark `0`. Marks west of it are negative.

He travels for `n` days. His bullocks never rest and always keep the same pace: every day he moves **exactly** `step` km, either east or west. He chooses the direction each day, and he turns only at night.

On the evening of day `i` a buyer waits at mark `post[i]`. If the trader spends that night at mark `x`, a porter carries the pepper to the buyer for 1 rupee per km, so he pays `|x - post[i]|` rupees.

**Find the least total number of rupees he pays to porters in the `n` days.**

Write the function `porterCost(n, step, post)` (in Python and C: `porter_cost`) that returns this number.
