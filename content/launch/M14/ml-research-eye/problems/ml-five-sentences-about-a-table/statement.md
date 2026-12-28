A paper on reading handwriting shows a table of accuracies in percent: one row a model, one column a test set. Column `j` is printed with `places[j]` decimals (0, 1 or 2). So a printed value `v` hides a true value: any real number at most half a unit of the last printed digit away from `v`, both ends included, and never below 0 or above 100. With 1 decimal, `78.4` may be anything from 78.35 to 78.45. The hidden values do not depend on each other.

Under the table stand claims. Let `A` and `B` be the **true** accuracies of models `a` and `b` on test set `j`, and $\bar{A}$, $\bar{B}$ their plain averages over all test sets:

| kind | the claim says | exactly |
|---|---|---|
| `points` | a is at least x percentage points above b | $A - B \ge x$ |
| `better` | a is at least x percent better than b | $A - B \ge \frac{x}{100} \cdot B$ |
| `cut` | a cuts the errors of b by at least x percent | $(100 - B) - (100 - A) \ge \frac{x}{100} \cdot (100 - B)$ |
| `fewer` | b makes at least x times as many errors as a | $100 - B \ge x \cdot (100 - A)$ |
| `mean` | on average a is at least x points above b | $\bar{A} - \bar{B} \ge x$ |
| `wins` | a is strictly above b on at least x test sets | number of sets with $A > B$ is $\ge x$ |
| `best` | on set j, a is strictly above every other model | `A >` all others |

Answer `1` if the claim is true for **every** possible set of hidden values, `0` if it is true for **none**, and `-1` if the printed table cannot tell.

**Write `judge_claims(table, places, kind, j, a, b, x)`.** To keep everything exact, `table` (shape `(r, c)`) and `x` hold whole numbers in thousandths: 78.4 is given as `78400`, and "at least 2 test sets" as `x = 2000`. `places` has length `c`. The last five are arrays of equal length, one entry a claim; `kind` holds the words. `j`, `a`, `b` count from 0; a value that a claim does not use is 0. Return an integer array with one answer a claim. Do not change the inputs.
