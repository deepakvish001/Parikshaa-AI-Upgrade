Let a **class token** attend over all patch tokens, and give the attention map over the photo.

With $N = gh \cdot gw$ tile tokens of `D` numbers:

1. Put the class token on top (`N + 1` rows) and add the position table (row 0 for the class token): $Z$, rows $z_0, \dots, z_N$.
2. Keys $k_i = z_i W_K$, values $v_i = z_i W_V$; only the class token asks, $q = z_0 W_Q$. Tables are `(D, d)`.
3. $$s_i = \frac{q \cdot k_i}{\sqrt{d}}, \qquad a_i = \frac{e^{s_i}}{\sum_{j=0}^{N} e^{s_j}}$$
4. Output $o = \sum_{i=0}^{N} a_i v_i$.

The map leaves out its look at itself and rescales the tile weights to add to 1:

$$m_i = \frac{a_i}{\sum_{j=1}^{N} a_j}, \qquad i = 1, \dots, N$$

**Write `read_out(cls, tiles, pos, wq, wk, wv, gh, gw)`.** Shapes `(D,)`, `(N, D)`, `(N + 1, D)` and three `(D, d)`. Return $a_0$, the map $m$ `(gh, gw)` and $o$ `(d,)`. Tiles are listed row by row from the top left.

Scores can run into millions, and $a_0$ can be so near 1 that nothing seems left; the map must still be right. There can be 10000 tiles, and an all-tokens-by-all-tokens table does not fit in memory.
