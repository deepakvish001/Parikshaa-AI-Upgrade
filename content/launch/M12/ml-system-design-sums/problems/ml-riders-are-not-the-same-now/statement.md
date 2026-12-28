The fare model was trained on last year's rides. Every week the team checks if today's rides still look like those: one number a feature that says how far its values have moved.

For one feature, take its values in the old table that are not missing, sorted: $v_0 \le v_1 \le \dots \le v_{n'-1}$.

- **Edges.** For $i = 1, \dots, b-1$ the value at place $\lfloor i \cdot n' / b \rfloor$ is an edge. Equal edges are kept once. If $n' = 0$ there are no edges.
- **Bins.** A value belongs to bin number "how many edges are smaller than or equal to it". Missing values (`nan`) have one more bin of their own, which exists even when nothing is missing. So with $e$ different edges there are $K = e + 2$ bins.
- **Shares.** So that an empty bin does no harm, every count gets half a row extra. With $c_j$ of the table's $N$ rows in bin $j$ (missing rows count in $N$):

$$p_j = \frac{c_j + 0.5}{N + 0.5 \cdot K}$$

- **Shift.** With $p$ from the old table and $q$ from the new one, in the **same bins**, and the natural logarithm:

$$\text{shift} = \sum_{j=1}^{K} (q_j - p_j) \cdot \log\frac{q_j}{p_j}$$

**Write `moved_most(old, new, b)`.** `old` has shape `(n, f)` and `new` has shape `(m, f)`: one row a ride, one column a feature. Return the float array of the `f` shifts and the number of the feature with the largest one, counted from 0. Shifts within `0.000000001` of the largest are equal to it, and the smallest feature number wins. Do not change the inputs.
