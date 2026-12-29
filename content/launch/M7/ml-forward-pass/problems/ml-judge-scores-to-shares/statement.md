Turn each row of raw scores into shares that add up to 1, and name the winning column.

For scores $z_0, z_1, \ldots, z_{c-1}$ the **softmax** share of grade $j$ is

$$p_j = \frac{e^{z_j}}{\sum_{i=0}^{c-1} e^{z_i}}$$

$e$ is about 2.718; the sum runs over the grades of the same row.

**Write `scores_to_shares(Z)`.** `Z` has shape `(n, c)`, a row per dance. **Return two arrays:**

1. `P` of shape `(n, c)`, the shares of every row;
2. `winner` of shape `(n,)`, the number, counted from 0, of the grade with the largest score; on a tie the **smallest** number.

Scores can be anything from `-10000` to `10000`, and the shares must be right for all. A share too small for a float may be `0`. Do not change `Z`.
