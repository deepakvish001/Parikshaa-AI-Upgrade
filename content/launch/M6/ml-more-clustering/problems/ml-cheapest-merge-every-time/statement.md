Build a hierarchy by always joining the two groups whose union raises the total spread the least.

The **spread** of group $G$ is the sum of squared distances of its stalls to their mean $c_G$:

$$W(G) = \sum_{x \in G} \|x - c_G\|^2$$

The **cost** of joining $A$ and $B$ is

$$\text{cost}(A, B) = W(A \cup B) - W(A) - W(B)$$

**Write `cheapest_merges(X)`.** `X` is an integer array of shape `(n, d)`, one stall a row. Stall `i` is group `i`; the first join makes group `n`, the next `n + 1`, and so on, until one group is left. Each time join the pair with the smallest cost.

**Ties.** Pairs whose cost is at most `0.000001` above the smallest count as equal. Write a pair `(a, b)` with `a < b`; take the smallest `a`, then the smallest `b`.

**Return a list of `n - 1` tuples `(a, b, cost, size)`**, `size` being the number of stalls in the new group. Do not change `X`.
