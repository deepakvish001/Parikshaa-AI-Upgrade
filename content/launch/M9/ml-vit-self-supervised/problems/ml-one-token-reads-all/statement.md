A camera photo of a parking lot is cut into `gh` rows and `gw` columns of tiles, and each tile is already a token of `D` numbers. To answer a question about the whole photo, one extra token is put **in front** of them: the **class token**. It asks every token, itself included, how much it matters, and mixes them.

With $N = gh \cdot gw$ tiles, do this:

**Step 1.** Stack the class token on top of the `N` tile tokens. This gives $N + 1$ rows. Add the position table, which has one row for each of them, row 0 for the class token. Call the result $Z$, with rows $z_0, z_1, \dots, z_N$.

**Step 2.** Row `i` has a key $k_i = z_i W_K$ and a value $v_i = z_i W_V$. Only the class token asks, with the query $q = z_0 W_Q$. The three weight tables have shape `(D, d)`.

**Step 3.** The score of row `i` and the weights are

$$s_i = \frac{q \cdot k_i}{\sqrt{d}}, \qquad a_i = \frac{e^{s_i}}{\sum_{j=0}^{N} e^{s_j}}$$

**Step 4.** The output is $o = \sum_{i=0}^{N} a_i v_i$, a row of `d` numbers.

People also want to see **where on the photo** the class token looked. For that map its look at itself is left out, and the tile weights are scaled so that they add up to 1:

$$m_i = \frac{a_i}{\sum_{j=1}^{N} a_j}, \qquad i = 1, \dots, N$$

**Write `read_out(cls, tiles, pos, wq, wk, wv, gh, gw)`.** The shapes are `(D,)`, `(N, D)`, `(N + 1, D)` and three times `(D, d)`. Return three things: the number $a_0$, the map $m$ with shape `(gh, gw)`, and the output $o$ with shape `(d,)`. The tiles are listed row by row from the top left, each row from left to right.

Scores can run into the millions, and $a_0$ can be so close to 1 that nothing seems left for the tiles. The map must be right then too. There can be 10000 tiles, and a table of all tokens against all tokens does not fit in the memory limit.
