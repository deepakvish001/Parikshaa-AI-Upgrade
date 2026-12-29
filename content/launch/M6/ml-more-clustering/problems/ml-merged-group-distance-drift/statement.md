Repair average-linkage clustering. `table[i][j]` is the walking time between stalls $i$ and $j$; each stall starts as its own group.

$$D(A, B) = \frac{1}{|A| \cdot |B|} \sum_{a \in A} \sum_{b \in B} \text{table}[a][b]$$

Each step joins the two groups with the smallest $D$ and writes $D$ down as the **height** of the join, until one group is left ($n - 1$ heights).

The program gives wrong answers:

- For 2 or 3 stalls every height is right.
- For bigger tables the first heights are right; later ones are sometimes a little too high, sometimes too low.
- It never crashes, and on some bigger tables all heights are right.

**Find the fault and repair `join_heights(table)`.** `table` is a symmetric integer array of shape `(n, n)` with zeros on the diagonal. **Return the `n - 1` heights** in the order of the joins. Do not change the input. You may also write it anew.

In every test one pair is strictly closest in each step, so ties need no rule.
