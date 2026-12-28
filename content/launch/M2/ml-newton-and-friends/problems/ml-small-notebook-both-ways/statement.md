A rescue drone flies down towards the lowest point of a hill map with `d` coordinates. After each move it knows a pair: $s$, the change of its place, and $y$, the change of the slope. Its chip is small, so it keeps a **notebook** of at most `m` pairs.

A new pair is **kept** only when $s^\top y > 0.1 \, \|s\| \, \|y\|$. A pair that is not kept leaves the notebook exactly as it was. When a kept pair makes the notebook longer than `m`, the oldest pair in it is thrown away.

The notebook stands for a `d` by `d` table $H$. With no pair in it, $H$ is the identity. Otherwise take the newest pair and start with

$$H_0 = \frac{s^\top y}{y^\top y} \, I$$

Then go through all pairs of the notebook from the oldest to the newest. Each pair changes the table once:

$$H \leftarrow V H V^\top + \frac{s s^\top}{s^\top y}, \qquad V = I - \frac{s y^\top}{s^\top y}$$

The drone asks two kinds of question. "Which way?" gives a slope $g$ and wants $-H g$. "What bend?" gives a move $v$ and wants the vector $u$ with $H u = v$, which is the change of slope the notebook expects after the move $v$.

**Write the class `Notebook(d, m)`** with the methods `add(s, y)`, which returns nothing, `which_way(g)` and `what_bend(v)`, which each return a float array of shape `(d,)`. All arguments are float arrays of shape `(d,)`; do not change them. `d` goes up to 20000, where the full table would need 3.2 GB; the judge gives 256 MB.
