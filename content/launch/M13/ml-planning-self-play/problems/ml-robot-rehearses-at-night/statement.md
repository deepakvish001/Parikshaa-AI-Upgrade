A delivery robot learns its way through a housing colony with `S` places and `A` buttons at each place, both numbered from 0. Real steps are slow and drain the battery. So after every real step the robot stands still and **goes over old steps in its memory**, `K` of them.

The robot keeps two things:

- a table of scores $Q$ of shape `(S, A)`, zeros at the start;
- a **memory**: for each pair (place, button) tried so far, what happened the **last** time: the reward and the next place, and the number of that real step. Gates open and close, so an older result of the same pair is forgotten.

The real steps are numbered $t = 1, 2, \dots$ Step $t$ is a row `(s, a, r, z)`: at place $s$ button $a$ gave reward $r$ and led to place $z$. If $z$ is `-1` the parcel is delivered and nothing follows. For each row:

1. **Learn** from the real step:

$$Q[s, a] \leftarrow Q[s, a] + \alpha \, (r + \gamma \max_b Q[z, b] - Q[s, a])$$

   If $z$ is `-1`, the part with $\gamma$ is left out.
2. **Write** this step into the memory.
3. **Rehearse** `K` times, one after another. Let $m$ be the number of different pairs in the memory, listed in the order in which each was **first** tried. The next given number $u$ picks the pair at index `int(u * m)`. Learn from its remembered result by the same rule, but with the reward

$$r + \kappa \sqrt{t - \text{last}}$$

where $\text{last}$ is the number of the real step in which this pair was last tried. A pair not tried for long looks a little better, so the robot will go and check it again. A rehearsal is not a try: it changes only $Q$.

**Write `rehearse(S, A, steps, picks, alpha, gamma, kappa)`.** `steps` is an integer array of shape `(n, 4)` and `picks` a float array of shape `(n, K)`: row `i` belongs to step `i + 1`. Return $Q$. Do not change the inputs.
