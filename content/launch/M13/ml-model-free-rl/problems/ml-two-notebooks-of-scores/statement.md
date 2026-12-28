In our board game **Gupha** there are `S` caves with `A` ropes in each, both numbered from 0. Pulling a rope gives gold or takes some away, and leads to another cave or out of the hill. Three children learn how good each rope is from the same log. All their notebooks are tables of shape `(S, A)` that start with zeros.

A log row is `(s, a, r, z, c)`: in cave $s$ rope $a$ was pulled, it gave $r$ gold, and the player is now in cave $z$, or outside if $z$ is `-1`. The last number $c$ is a coin, 0 or 1. The rows are read once, in order.

**Naina** has one notebook $N$ and does not look at the coin. For each row

$$N[s, a] \leftarrow N[s, a] + \alpha \, (r + \gamma \max_b N[z, b] - N[s, a])$$

Her trouble: after a few lucky pulls a poor rope looks great, and the maximum picks just such ropes. Her scores come out too high.

**The twins** Aman and Bela have a notebook each, $T_0$ and $T_1$. The coin says whose turn it is: only $T_c$ learns from this row.

1. The twin whose turn it is chooses the best rope of cave $z$ in the **own** notebook: $b$ is the rope with the largest $T_c[z, b]$.
2. The **other** twin tells what that rope is worth: $T_{1-c}[z, b]$.
3. $T_c[s, a] \leftarrow T_c[s, a] + \alpha \, (r + \gamma \, T_{1-c}[z, b] - T_c[s, a])$

If the player is outside, nothing comes later: for all three children the target is just $r$.

The ready function `best_rope(row)` gives the best rope: scores within `1e-9` of the best count as equal, and the lowest number wins.

**Write `twin_scores(S, A, log, alpha, gamma)`.** `log` is an integer array of shape `(n, 5)`. Return `T0`, `T1` and an array `gap` of length `S`: how much more Naina expects in each cave than the twins do together,

$$\text{gap}[s] = \max_a N[s, a] - \max_a \frac{T_0[s, a] + T_1[s, a]}{2}$$
