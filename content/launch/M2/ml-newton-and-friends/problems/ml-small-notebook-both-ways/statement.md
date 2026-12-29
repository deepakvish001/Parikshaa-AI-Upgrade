Keep at most `m` curvature pairs and answer two questions with the BFGS matrix they stand for.

After each move you get a pair: $s$, the change of place, and $y$, the change of slope (both length `d`). A pair is **kept** only when $s^\top y > 0.1 \, \|s\| \, \|y\|$; otherwise the notebook is unchanged. When a kept pair makes it longer than `m`, drop the oldest.

The notebook stands for a `d` × `d` table $H$. Empty: identity. Otherwise start from the newest pair with

$$H_0 = \frac{s^\top y}{y^\top y} \, I$$

then apply all pairs from oldest to newest:

$$H \leftarrow V H V^\top + \frac{s s^\top}{s^\top y}, \qquad V = I - \frac{s y^\top}{s^\top y}$$

"Which way?" gives a slope $g$ and wants $-H g$. "What bend?" gives a move $v$ and wants $u$ with $H u = v$.

**Write the class `Notebook(d, m)`** with methods `add(s, y)` (returns nothing), `which_way(g)` and `what_bend(v)` (each **returns a float array of shape `(d,)`**).

All arguments are float arrays of shape `(d,)`; do not change them. `d` goes up to 20000, where the full table needs 3.2 GB; the judge gives 256 MB.
