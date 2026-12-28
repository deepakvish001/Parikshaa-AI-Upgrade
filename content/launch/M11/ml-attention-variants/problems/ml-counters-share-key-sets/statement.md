In a hostel canteen every counter asks its own question, but neighbouring counters look it up in the same register. Attention can work this way too: there are `H` **query heads**, but only `G` sets of keys and values, and `G` divides `H`.

`X` has one row of `d` numbers for each of `n` tokens. With $s$ numbers in a head:

$$Q = X W_Q, \quad K = X W_K, \quad V = X W_V$$

`Q` has $H \cdot s$ columns: the first $s$ belong to query head 0, the next $s$ to head 1, and so on. `K` and `V` have $G \cdot s$ columns, cut into `G` sets in the same way.

The query heads are shared out **in order**: the first $H / G$ heads use set 0, the next $H / G$ heads use set 1, and so on. For head $h$ with set $g$, token $i$ sees only itself and the tokens before it:

$$a_{ij} = \text{softmax}_{j \le i}\left(\frac{Q_i^{(h)} \cdot K_j^{(g)}}{\sqrt{s}}\right), \qquad O_i^{(h)} = \sum_{j \le i} a_{ij} V_j^{(g)}$$

**Write `shared_attention(X, WQ, WK, WV, H, G)`.** Return an array of shape `(n, H * s)`: the outputs of head 0, then of head 1, and so on, side by side. There is no other projection after that. Scores can be as large as some thousands, so take care of `exp`. Do not change the inputs.
