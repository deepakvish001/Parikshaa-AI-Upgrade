Scores ke ek set ka hinge loss, plain ya squared, aur uske slopes nikaalo.

**`margin_bill(score, side, margin, squared)` likho.**

- `score`: `(n,)` shape ka float array, har team ke liye model ka score $s$.
- `side`: `(n,)` shape ka float array, sach $y$: `1` ya `-1`.
- `margin`: ek number $m$.
- `squared`: `True` ya `False`.

Har row ka ek gap hai:

$$g_i = m - y_i \cdot s_i$$

Jis row mein $g_i > 0$ ho wo **pay karti hai**: plain form mein $g_i$, squared form mein $g_i^2$. Jis row mein $g_i \le 0$ ho wo kuch nahi deti. Loss saari `n` rows ka mean hai, unka bhi jo kuch nahi detin.

**Return karo** teen cheezein:

- mean loss
- pay karne wali rows ki ginti
- `(n,)` shape ka array jisme har score ke liye mean loss ka slope ho, $\partial\,\text{mean} / \partial\,s_i$

Jo row kuch nahi deti uska slope 0 hai, aur theek margin wali row ka bhi. Inputs ko mat badalna.
