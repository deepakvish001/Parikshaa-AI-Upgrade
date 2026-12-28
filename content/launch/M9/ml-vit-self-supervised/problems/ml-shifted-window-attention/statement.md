A satellite photo has thousands of tiles. If every tile asks every other one, the work grows with the square of their number. So fences are put up, and a tile asks only the tiles inside its own **piece**. In the next layer the fences stand in other places, so news can cross the old ones.

The photo is a table of tokens `x` with shape `(H, W, D)`: `H` rows and `W` columns of tiles, `D` numbers each. A window is `mh` rows high and `mw` columns wide, `H` is a multiple of `mh` and `W` a multiple of `mw`. The **shift** `sh`, `sw` says where the fences stand:

- across the photo, just above the rows `sh`, `sh + mh`, `sh + 2mh`, … as far as the photo goes;
- down the photo, just left of the columns `sw`, `sw + mw`, `sw + 2mw`, … in the same way.

`0 ≤ sh < mh` and `0 ≤ sw < mw`. With shift 0 all pieces are whole windows. With another shift the pieces at the border are smaller. The left and the right border of the photo are **not** neighbours, and the top and the bottom are not either.

Each token has a query $q_a = x_a W_Q$, a key $k_a = x_a W_K$ and a value $v_a = x_a W_V$; the three tables have shape `(D, d)`. Tile `a` stands in row $r_a$ and column $c_a$. For two tiles of the same piece the score is

$$s_{ab} = \frac{q_a \cdot k_b}{\sqrt{d}} + \text{bias}[\,r_a - r_b + mh - 1,\; c_a - c_b + mw - 1\,]$$

Here `a` is the tile that asks. The table `bias` has the shape `(2·mh - 1, 2·mw - 1)`: one learned number for each distance two tiles of a window can have. The output of tile `a` is the mix over its piece $P(a)$, itself included:

$$o_a = \sum_{b \in P(a)} \frac{e^{s_{ab}}}{\sum_{g \in P(a)} e^{s_{ag}}} \, v_b$$

**Write `fenced_attention(x, WQ, WK, WV, bias, mh, mw, sh, sw)`.** Return an array of shape `(H, W, d)`, each output at the place of its tile. Scores can run into the millions, so take care with the exponential. Do not change the inputs.
