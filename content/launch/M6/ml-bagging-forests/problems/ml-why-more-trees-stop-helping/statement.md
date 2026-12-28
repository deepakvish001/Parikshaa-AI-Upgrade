A forest guesses the yield of a farm by the **mean** of its trees. Train the same forest again on other rows and the guess moves a little. How much it moves is its **variance**, and more trees should make it smaller. The farm office wants to know how many trees are worth paying for.

What is known about the trees:

- The guess of every single tree has the same variance $v$.
- Any two different trees $a$ and $b$ are alike to the same degree. Their correlation is $r$ percent, which means

$$\text{Cov}(a, b) = \frac{r}{100} \cdot v$$

Remember that the variance of a sum is the sum of the covariances of **all ordered pairs**, a tree with itself included, and that $\text{Cov}(a, a) = v$.

**Work out the formula on paper, then write `enough_trees(v, r, trees, goal)`.** All four are 1-D arrays of whole numbers (`int64`) of the same length, one entry per forest. Return three arrays:

- `now`: the variance of the mean of `trees` trees.
- `floor`: the value which that variance comes near to when the number of trees grows without end.
- `need`: the smallest number of trees, at least 1, for which the variance of the mean is **at most** `goal`; or `-1` when no number of trees gets there.

`need` must be exact, and it can be a very large number, so trying one number of trees after another will not do. Do not change the inputs.
