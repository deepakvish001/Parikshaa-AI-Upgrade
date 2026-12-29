Measure how well each shopper fits its own group compared with the next best one, using straight-line (not squared) distance.

For shopper $i$:

- $a_i$ is the mean distance to the **other** members of the own group.
- $b_i$: for every other group take the mean distance to all its members; $b_i$ is the smallest of these means.

$$s_i = \frac{b_i - a_i}{\max(a_i, b_i)}$$

The score is near 1 for a good fit and below 0 when another group is closer. Three cases give $s_i = 0$: the shopper is alone in the group, $\max(a_i, b_i) = 0$, or there is only one group in all.

**Write `fit_score(shoppers, group)`.** `shoppers` is a float array of shape `(n, d)`, `group` an integer array of length `n`. Group numbers can be any whole numbers with gaps, such as 4, 7 and 90. **Return the mean of all $s_i$, and an array** with the mean $s_i$ inside each group, in **increasing order of group number**.
