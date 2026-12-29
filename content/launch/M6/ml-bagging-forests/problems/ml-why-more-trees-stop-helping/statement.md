For a forest that averages its trees, find the variance of the guess and how many trees reach a goal.

- Every tree's guess has the same variance $v$.
- Any two different trees $a$ and $b$ have correlation $r$ percent:

$$\text{Cov}(a, b) = \frac{r}{100} \cdot v$$

The variance of a sum is the sum of the covariances of **all ordered pairs**, a tree with itself included, and $\text{Cov}(a, a) = v$.

**Work out the formula on paper, then write `enough_trees(v, r, trees, goal)`.** All four are 1-D `int64` arrays of the same length, one entry per forest. **Return three arrays:**

- `now`: the variance of the mean of `trees` trees.
- `floor`: the value that variance comes near to when the number of trees grows without end.
- `need`: the smallest number of trees, at least 1, for which the variance of the mean is **at most** `goal`; or `-1` when no number gets there.

`need` must be exact and can be very large, so trying one number of trees after another will not do. Do not change the inputs.
