Compute attention where each tile attends only inside its own window, with the windows shifted.

Tokens `x` are `(H, W, D)`. A window is `mh` rows by `mw` columns, and `H`, `W` are multiples. Fences with **shift** `sh`, `sw` stand:

- across, just above rows `sh`, `sh + mh`, `sh + 2mh`, …;
- down, just left of columns `sw`, `sw + mw`, `sw + 2mw`, ….

`0 ≤ sh < mh` and `0 ≤ sw < mw`. With shift 0 all pieces are whole windows; otherwise border pieces are smaller. Opposite borders are **not** neighbours.

Each token has $q_a = x_a W_Q$, $k_a = x_a W_K$, $v_a = x_a W_V$, tables `(D, d)`. Tile `a` is at row $r_a$, column $c_a$. Within a piece:

$$s_{ab} = \frac{q_a \cdot k_b}{\sqrt{d}} + \text{bias}[\,r_a - r_b + mh - 1,\; c_a - c_b + mw - 1\,]$$

`a` asks; `bias` is `(2·mh - 1, 2·mw - 1)`. The output of `a` over its piece $P(a)$, itself included:

$$o_a = \sum_{b \in P(a)} \frac{e^{s_{ab}}}{\sum_{g \in P(a)} e^{s_{ag}}} \, v_b$$

**Write `fenced_attention(x, WQ, WK, WV, bias, mh, mw, sh, sw)`.** Return `(H, W, d)`, each output at its tile's place. Scores can run into millions, so take care with the exponential. Do not change the inputs.
