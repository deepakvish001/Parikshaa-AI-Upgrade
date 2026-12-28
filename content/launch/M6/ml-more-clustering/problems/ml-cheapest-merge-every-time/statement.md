A tea company starts with every stall as a group of its own. Each evening it joins **two** groups into one, until a single group is left.

The **spread** of a group $G$ is the sum of squared distances of its stalls to its centre $c_G$, the mean of its stalls:

$$W(G) = \sum_{x \in G} \|x - c_G\|^2$$

The **cost** of joining $A$ and $B$ is how much the total spread rises:

$$\text{cost}(A, B) = W(A \cup B) - W(A) - W(B)$$

**Write `cheapest_merges(X)`.** `X` is an integer array of shape `(n, d)`, one stall a row. Stall `i` is group `i`. The first join makes group `n`, the next one `n + 1`, and so on. Every evening join the pair with the smallest cost.

**Ties.** All pairs whose cost is at most `0.000001` above the smallest count as equal. Write a pair as `(a, b)` with `a < b`; take the smallest `a`, then the smallest `b`.

Return a list of `n - 1` tuples `(a, b, cost, size)`, where `size` is the number of stalls in the new group. Do not change `X`.

The program around your function reads the cases and prints the results.
