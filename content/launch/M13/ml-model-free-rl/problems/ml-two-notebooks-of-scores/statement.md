Learn from one log with both plain Q-learning and Double Q-learning, and measure how much higher plain Q-learning comes out.

**Write `twin_scores(S, A, log, alpha, gamma)`.** `log` is an integer array `(n, 5)`. All tables are `(S, A)` and start at zeros. A row `(s, a, r, z, c)`: in cave $s$ rope $a$ was pulled, gave $r$ gold, now in cave $z$, or outside if $z$ is `-1`; $c$ is a coin, 0 or 1. Read rows once, in order.

**Naina** has one table $N$ and ignores the coin:

$$N[s, a] \leftarrow N[s, a] + \alpha \, (r + \gamma \max_b N[z, b] - N[s, a])$$

**Twins** have tables $T_0$ and $T_1$. Only $T_c$ learns from a row:

1. $b$ = the rope with the largest $T_c[z, b]$ (the learner's **own** table).
2. The **other** table gives its worth: $T_{1-c}[z, b]$.
3. $T_c[s, a] \leftarrow T_c[s, a] + \alpha \, (r + \gamma \, T_{1-c}[z, b] - T_c[s, a])$

If outside, the target is just $r$ for all three.

The ready function `best_rope(row)` gives the best rope: scores within `1e-9` of the best are equal, lowest number wins.

**Return `T0`, `T1` and an array `gap` of length `S`:**

$$\text{gap}[s] = \max_a N[s, a] - \max_a \frac{T_0[s, a] + T_1[s, a]}{2}$$
