Run k-means while skipping distance measurements that bounds prove unnecessary, and count the ones measured.

Each stall $i$ keeps its depot $a_i$, a number $u_i$ **never less** than its distance to it, and $l_i$ **never more** than its distance to any other depot.

**Start.** Measure all `n · k` distances. $a_i$ is the nearest depot, $u_i$ the smallest distance, $l_i$ the second smallest.

**Each round:**

1. Every depot moves to the mean of its stalls (no stalls: stays). Let $p_j$ be how far depot $j$ moved.
2. $u_i$ grows by $p_{a_i}$, and $l_i$ falls by the **largest** of all $p_j$.
3. Let $s_j$ be **half** the distance from depot $j$ to the nearest other depot, at the new places:

$$b_i = \max(l_i, s_{a_i})$$

4. If $u_i \le b_i$, stall $i$ is done. Otherwise measure its distance to its own depot (**1** distance) into $u_i$. If now $u_i \le b_i$, done. Otherwise measure the other depots (**k - 1** distances) and set $a_i$, $u_i$, $l_i$ as at the start.

**Write `fewer_looks(X, C, rounds)`.** `X` has shape `(n, d)`, first depots `C` shape `(k, d)`, both floats. Do the start and exactly `rounds` rounds. **Return the depots** after the last round **and the number of stall-to-depot distances** measured (depot-to-depot distances are not counted). Do not change the inputs.
