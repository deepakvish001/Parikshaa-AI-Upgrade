A program groups tea stalls by walking time. `table[i][j]` is the walking time between stalls $i$ and $j$. At first every stall is a group of its own.

The distance between two groups $A$ and $B$ is the mean walking time over **all** pairs with one stall in each:

$$D(A, B) = \frac{1}{|A| \cdot |B|} \sum_{a \in A} \sum_{b \in B} \text{table}[a][b]$$

In each step the two groups with the smallest $D$ are joined into one, and that $D$ is written down as the **height** of the join. This goes on until one group is left, so there are $n - 1$ heights.

The program in the editor should do this, but its answers are wrong. The team reports:

- For 2 or 3 stalls every height is right.
- For bigger tables the first heights are right. Later ones are sometimes a little too high and sometimes a little too low.
- It never crashes, and on some bigger tables all heights are right.

**Find the fault and repair `join_heights(table)`.** `table` is a symmetric integer array of shape `(n, n)` with zeros on the diagonal. Return the `n - 1` heights in the order of the joins. Do not change the input. You may also write the function anew.

In every test one pair of groups is strictly the closest in each step, so ties need no rule. The program around your function reads the cases and prints the results.
