A robot learns action values with Dyna-Q+: after each real step it also rehearses `K` remembered steps.

**Write `rehearse(S, A, steps, picks, alpha, gamma, kappa)`.** `steps` is an integer array `(n, 4)`, `picks` a float array `(n, K)`: row `i` belongs to step `i + 1`. Places (`S`) and buttons (`A`) are numbered from 0.

It keeps $Q$, `(S, A)`, zeros at first, and a **memory**: for each (place, button) tried, the reward and next place of the **last** time, and that step's number.

Real steps are $t = 1, 2, \dots$; a row `(s, a, r, z)` means: at $s$, button $a$ gave $r$ and led to $z$; `z` = `-1` means delivered, nothing follows. For each row:

1. **Learn**:

$$Q[s, a] \leftarrow Q[s, a] + \alpha \, (r + \gamma \max_b Q[z, b] - Q[s, a])$$

 If $z$ is `-1`, drop the $\gamma$ part.
2. **Write** the step into memory.
3. **Rehearse** `K` times, one after another. With $m$ different pairs in memory, listed in the order each was **first** tried, the next number $u$ picks index `int(u * m)`. Learn from its remembered result by the same rule, with reward

$$r + \kappa \sqrt{t - \text{last}}$$

 where $\text{last}$ is the step when that pair was last really tried. A rehearsal is not a try: it changes only $Q$.

**Return $Q$.** Do not change the inputs.
