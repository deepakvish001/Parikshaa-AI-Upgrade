Tea stalls are served by `k` depots. Again and again every depot moves to the mean of its stalls and every stall looks for its nearest depot. Most stalls never change, so most distances are measured for nothing. This is a rule that proves "no change" without measuring.

Each stall $i$ keeps its depot $a_i$, a number $u_i$ that is **never less** than its distance to that depot, and a number $l_i$ that is **never more** than its distance to any other depot.

**Start.** Measure all `n · k` distances. $a_i$ is the nearest depot, $u_i$ the smallest distance, $l_i$ the second smallest.

**Each round:**

1. Every depot moves to the mean of its stalls; a depot without stalls stays. Let $p_j$ be the distance depot $j$ moved.
2. $u_i$ grows by $p_{a_i}$, and $l_i$ falls by the **largest** of all $p_j$.
3. Let $s_j$ be **half** the distance from depot $j$ to the nearest other depot, at the new places. The bar of stall $i$ is

$$b_i = \max(l_i, s_{a_i})$$

4. If $u_i \le b_i$, stall $i$ is done. Otherwise measure its distance to its own depot (**1** distance) and put it in $u_i$. If now $u_i \le b_i$, it is done. Otherwise measure the other depots too (**k - 1** distances) and set $a_i$, $u_i$ and $l_i$ as at the start.

**Write `fewer_looks(X, C, rounds)`.** `X` has shape `(n, d)`, the first depots `C` have shape `(k, d)`, both floats. Do the start and then exactly `rounds` rounds. Return the depots after the last round and the number of stall-to-depot distances measured. Distances between depots are not counted. Do not change the inputs.

The program around your function reads the cases and prints the results.
