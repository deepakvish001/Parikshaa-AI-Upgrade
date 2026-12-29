Measure how far each feature of today's data has moved from the old training data, with the population stability index.

**Write `moved_most(old, new, b)`.** `old` has shape `(n, f)` and `new` `(m, f)`: one row per ride, one column per feature.

For one feature, sort the non-missing values of the old table: $v_0 \le v_1 \le \dots \le v_{n'-1}$.

- **Edges.** For $i = 1, \dots, b-1$ the value at place $\lfloor i \cdot n' / b \rfloor$ is an edge. Equal edges are kept once. If $n' = 0$ there are none.
- **Bins.** A value's bin number is how many edges are smaller than or equal to it. `nan` has one more bin of its own, which exists even if nothing is missing. So with $e$ different edges there are $K = e + 2$ bins.
- **Shares.** Every count gets half a row extra. With $c_j$ of a table's $N$ rows in bin $j$ (missing rows count in $N$):

$$p_j = \frac{c_j + 0.5}{N + 0.5 \cdot K}$$

- **Shift.** With $p$ from old and $q$ from new, in the **same bins**, natural log:

$$\text{shift} = \sum_{j=1}^{K} (q_j - p_j) \cdot \log\frac{q_j}{p_j}$$

**Return the float array of the `f` shifts, and the number of the feature with the largest one** (from 0). Shifts within `0.000000001` of the largest are equal to it; the smallest feature number wins. Do not change the inputs.
