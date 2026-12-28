At a dance contest in Nagpur a network plays the judge. For every dance its last layer gives `c` raw scores, one for each grade. A raw score can be any number, so it is hard to read. The network should end with **shares**: numbers from 0 to 1 that add up to 1 in every row.

The function that does this is called **softmax**. For one row with the scores $z_0, z_1, \ldots, z_{c-1}$ the share of grade $j$ is

$$p_j = \frac{e^{z_j}}{\sum_{i=0}^{c-1} e^{z_i}}$$

Here $e$ is the base of the natural logarithm, about 2.718, and the sum runs over all grades of the same row.

**Write `scores_to_shares(Z)`.** `Z` has shape `(n, c)`: one row per dance, one column per grade. Return two arrays:

1. `P` of shape `(n, c)` with the shares of every row;
2. `winner` of shape `(n,)` with the number of the grade, counted from 0, that has the largest score in its row. If several grades share the largest score, take the **smallest** number.

The scores can be anything from `-10000` to `10000`, and the shares must be right for all of them. A share too small for a float may be `0`. Do not change `Z`.

The program around your function reads the cases and prints the results.
