A camera cart must follow a runner. Each second, plan `H` pushes with the cross-entropy method, do only the first, and plan again.

**Write `follow_runner(p, v, track, gust, grip, lam, sd0, keep, draws)`.** `p`, `v`: start place and speed; `track`, `gust`: length `T`; `keep` is `E`; `draws` `(I, N, H)`.

**Model:** a push $a$ from $-1$ to $1$:

$$v \leftarrow \text{grip} \cdot v + a, \qquad p \leftarrow p + v$$

(new $v$ in the second rule). The **real** cart also gets $\text{gust}_t$ added to the new $v$ in second $t$; the planner does not know wind, only the real $p$ and $v$ before each push. `track[t]` is the runner's place after second `t`, for `t = 0 … T-1`.

**Planning** keeps `mean` and `sd` of `H` pushes. For each round `i = 0 … I-1`:

1. Plan `j` is `mean + sd * draws[i, j]`, each push clipped to $-1$ to $1$.
2. Run each plan through the model from the real $p$, $v$. Cost:

$$\sum_{k=0}^{H-1} \left( (p_k - \text{track}[t + k])^2 + \lambda \, a_k^2 \right)$$

 $p_k$ is the imagined place after push $k$. Past `track`'s end, reuse its last number.
3. Take the `E` cheapest (tie: lower `j`). `mean` and `sd` become their mean and standard deviation (divide by `E`).

Then really do `mean[0]`.

**Between seconds.** `mean` starts as zeros; for the next second it shifts left one place with 0 at the end. `sd` restarts at `sd0` every second. The same `draws` are used every second.

**Return the pushes done and the real places after each second** (length `T`). Large cases need all plans moved at once.
