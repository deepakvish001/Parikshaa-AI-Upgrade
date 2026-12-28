A tea cart moves between `S` spots, one spot an hour. Nobody wrote down where it stood, but the owner noted the snack that sold best in each hour, one of `M` kinds. In a few hours a friend also saw the cart, so there the spot is known for sure.

The model is given:

- `start[i]`: the chance that the first hour is at spot `i`;
- `trans[i][j]`: the chance that spot `i` is followed by spot `j`;
- `emit[i][o]`: the chance that snack `o` sells best at spot `i`.

The day has `n` hours. `sold[t]` is the snack of hour `t`, and `seen[t]` is the spot where the friend saw the cart, or `-1` if nobody saw it. A list of spots $z$ that does not agree with `seen` has chance 0. Any other list has the weight

$$w(z) = \text{start}[z_0] \cdot \prod_{t=1}^{n-1} \text{trans}[z_{t-1}][z_t] \cdot \prod_{t=0}^{n-1} \text{emit}[z_t][\text{sold}_t]$$

and its chance, given the **whole** record, is $w(z)$ divided by the sum of all weights. What was noted in the evening thus also changes the guess about the morning.

**Write `look_back(start, trans, emit, sold, seen, ask)`.** The shapes are `(S,)`, `(S, S)`, `(S, M)`, `(n,)`, `(n,)` and `(q,)`. Return two arrays:

- `spot`, shape `(q, S)`: `spot[k][i]` is the chance that the cart was at spot `i` in hour `ask[k]`, given the whole record;
- `moves`, shape `(S, S)`: `moves[i][j]` is the expected number of times that spot `i` was followed at once by spot `j`, given the whole record. That is the sum over `t` of the chance that hour `t` was at `i` and hour `t + 1` at `j`.

Hours count from 0. With one hour, `moves` is all 0. Do not change the inputs.

The program around your function reads the cases and prints the results.
