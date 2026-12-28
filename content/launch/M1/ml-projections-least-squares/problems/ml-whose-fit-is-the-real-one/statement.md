A photo shop guesses how much ink a print will take from its measures, such as size and darkness. Row $i$ of the table `A` holds the measures of one old print, and `y[i]` is the ink it really took. A list of `n` weights $c$, one per column, guesses $\sum_j A_{ij} c_j$. The **miss** of the weights is

$$S(c) = \sum_i \left( y_i - \sum_j A_{ij} c_j \right)^2$$

Several helpers each claim that their weights are the best. For each claim the owner asks two things.

- Is the claim **right**: does **no** list of weights at all have a smaller miss?
- If it is wrong: how much smaller can the miss get when only **one** of its weights is changed, to any value, and the others stay? Take the weight where this helps most. Call this drop the **saving**.

Several different claims can be right together. It can also happen that none is.

**Write `check_claims(A, y, claims)`.** `A` is an `(m, n)` float array, `y` has `m` numbers, `claims` is a `(k, n)` array with one claim a row. Return `right`, an array of `k` True or False, and `saving`, an array of `k` numbers with 0 for every right claim.

The claims are rounded numbers. So a claim counts as right when its miss is less than $10^{-9} \cdot \sum_i y_i^2$ above the smallest possible one. No test comes near this limit: right claims are at least 100 times closer, and for wrong ones even the saving is over 100 times larger.
