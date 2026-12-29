For each claimed weight vector, say whether it is a least squares solution and, if not, how much changing one weight can improve it.

Row $i$ of `A` holds the measures of an old print, and `y[i]` is the ink it took. Weights $c$ guess $\sum_j A_{ij} c_j$. Their **miss** is

$$S(c) = \sum_i \left( y_i - \sum_j A_{ij} c_j \right)^2$$

For each claim:

- Is it **right**: does **no** list of weights have a smaller miss?
- If wrong: how much smaller can the miss get when only **one** weight is changed, to any value, the others staying? Take the weight that helps most. This drop is the **saving**.

Several different claims can be right together, or none.

**Write `check_claims(A, y, claims)`.** `A` is an `(m, n)` float array, `y` has `m` numbers, `claims` is a `(k, n)` array, one claim per row.

**Return `right`, an array of `k` True or False, and `saving`, an array of `k` numbers, 0 for every right claim.**

Claims are rounded, so a claim is right when its miss is less than $10^{-9} \cdot \sum_i y_i^2$ above the smallest possible. No test comes near this limit: right claims are at least 100 times closer, and for wrong ones even the saving is over 100 times larger.
