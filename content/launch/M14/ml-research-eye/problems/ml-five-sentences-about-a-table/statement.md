A results table prints rounded accuracies. Decide for each claim whether it is surely true, surely false or cannot be told.

**Write `judge_claims(table, places, kind, j, a, b, x)`.** `table` `(r, c)`: rows are models, columns test sets, in percent; column `j` has `places[j]` decimals (0, 1 or 2). A printed `v` hides any real true value at most half a unit of the last digit away, ends included, and within 0 to 100; with 1 decimal `78.4` may be 78.35 to 78.45. Hidden values are independent.

`table` and `x` are whole numbers in thousandths: 78.4 is `78400`, "at least 2 test sets" is `x = 2000`. The last five are equal-length arrays, one per claim; unused values are 0; `j`, `a`, `b` from 0.

With true $A$, $B$ of models `a`, `b` on set `j`, and $\bar{A}$, $\bar{B}$ their averages over all sets:

| kind | the claim says | exactly |
|---|---|---|
| `points` | a is at least x percentage points above b | $A - B \ge x$ |
| `better` | a is at least x percent better than b | $A - B \ge \frac{x}{100} \cdot B$ |
| `cut` | a cuts the errors of b by at least x percent | $(100 - B) - (100 - A) \ge \frac{x}{100} \cdot (100 - B)$ |
| `fewer` | b makes at least x times as many errors as a | $100 - B \ge x \cdot (100 - A)$ |
| `mean` | on average a is at least x points above b | $\bar{A} - \bar{B} \ge x$ |
| `wins` | a is strictly above b on at least x test sets | number of sets with $A > B$ is $\ge x$ |
| `best` | on set j, a is strictly above every other model | `A >` all others |

**Return one integer per claim:** `1` if true for **every** possible hidden values, `0` if true for **none**, `-1` if the table cannot tell. Do not change the inputs.
