A help desk trained `K` helpers, one for each queue, all starting from the same base model. Now it wants a single model that does the work of all, without training again. A plain average makes each helper's changes weak, and changes in opposite directions wipe each other out. So the desk joins them in four steps.

`base` holds the `d` weights of the base model and `helpers` has shape `(K, d)`, one helper in each row. All weights are whole numbers (thousandths of the real weight). `tickets[k]` says how many tickets helper $k$ was trained on, and $T_k$ is that number.

1. **Change.** The change of helper $k$ in place $j$ is $c_{k,j} = \text{helpers}_{k,j} - \text{base}_j$.
2. **Trim.** Each helper keeps only its $\lceil d \cdot \text{keep} / 100 \rceil$ changes of largest absolute value; `keep` is a whole percent. If absolute values are equal, the smaller place $j$ goes first. All its other changes become 0.
3. **Vote.** For each place $j$ add up what is left, weighted by the tickets: $v_j = \sum_k T_k \, c_{k,j}$. The winning side of the place is the sign of $v_j$. If $v_j = 0$, there is no winner.
4. **Average.** Let $S_j$ be the helpers whose kept change in place $j$ is not 0 and has the winning sign. The joined weight is

$$\text{joined}_j = \text{base}_j + \text{scale} \cdot \frac{\sum_{k \in S_j} T_k \, c_{k,j}}{\sum_{k \in S_j} T_k}$$

A place with no winner keeps its base weight.

A place is **disputed** if, after the trim, at least one helper has a change above 0 there and at least one has a change below 0.

**Write `join_helpers(base, helpers, tickets, keep, scale)`.** Return the `d` joined weights and the number of disputed places. Do not change the inputs.
