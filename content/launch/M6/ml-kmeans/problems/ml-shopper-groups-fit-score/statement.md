A mall has put its shoppers into groups. For each shopper we ask: is this shopper closer to the own group than to the next best one? With the usual straight-line distance (not squared), for shopper $i$:

- $a_i$ is the mean distance to the **other** members of the own group.
- $b_i$: for every other group take the mean distance to all its members; $b_i$ is the smallest of these means.

$$s_i = \frac{b_i - a_i}{\max(a_i, b_i)}$$

The score is near 1 for a good fit, near 0 on the border, and below 0 when another group is closer. Three special cases give $s_i = 0$: the shopper is alone in the group, $\max(a_i, b_i) = 0$, or there is only one group in all.

**Write `fit_score(shoppers, group)`.** `shoppers` is a float array of shape `(n, d)` and `group` an integer array of length `n`. The group numbers can be any whole numbers with gaps, such as 4, 7 and 90. Return the mean of all $s_i$, and an array with the mean of $s_i$ inside each group, in **increasing order of the group number**.
