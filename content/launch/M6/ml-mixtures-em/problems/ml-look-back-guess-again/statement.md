Compute the chance of each hidden spot in asked hours, and the expected moves between spots, given a whole day of records, some spots being known.

A tea cart moves between `S` spots, one an hour; the best-selling snack (of `M`) of each hour was noted.

- `start[i]`: chance the first hour is at spot `i`;
- `trans[i][j]`: chance spot `i` is followed by spot `j`;
- `emit[i][o]`: chance snack `o` sells best at spot `i`.

The day has `n` hours. `sold[t]` is the snack of hour `t`, `seen[t]` the spot where a friend saw the cart, or `-1`. A list of spots $z$ that disagrees with `seen` has chance 0. Any other list has weight

$$w(z) = \text{start}[z_0] \cdot \prod_{t=1}^{n-1} \text{trans}[z_{t-1}][z_t] \cdot \prod_{t=0}^{n-1} \text{emit}[z_t][\text{sold}_t]$$

and its chance, given the **whole** record, is $w(z)$ divided by the sum of all weights.

**Write `look_back(start, trans, emit, sold, seen, ask)`.** Shapes `(S,)`, `(S, S)`, `(S, M)`, `(n,)`, `(n,)`, `(q,)`. **Return two arrays:**

- `spot`, shape `(q, S)`: `spot[k][i]` is the chance the cart was at spot `i` in hour `ask[k]`;
- `moves`, shape `(S, S)`: `moves[i][j]` is the expected number of times spot `i` was followed at once by spot `j`: the sum over `t` of the chance that hour `t` was at `i` and hour `t + 1` at `j`.

Hours count from 0. With one hour, `moves` is all 0. Do not change the inputs.
