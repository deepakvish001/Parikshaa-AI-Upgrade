On sports day a small **camera cart** rolls on a straight rail beside the runner. It should be where the runner is after each second. Its place is $p$ and its speed is $v$. In one second it gets a push $a$ from $-1$ to $1$:

$$v \leftarrow \text{grip} \cdot v + a, \qquad p \leftarrow p + v$$

with the new $v$ in the second rule. This is the cart's **model**. The real rail also has wind: in second $t$ the number $\text{gust}_t$ is added to the new $v$ too. The planner does not know the wind. It only sees the real $p$ and $v$ before each push.

`track[t]` is the runner's place after second `t`, for `t = 0 … T-1`. In every second the cart plans `H` pushes ahead, does **only the first one**, looks at where it really is, and plans again.

**Planning in one second.** The planner holds a guess `mean` of `H` pushes and a spread `sd` of `H` numbers. For each round `i = 0 … I-1`:

1. Make `N` plans: plan `j` is `mean + sd * draws[i, j]`, each push then cut to the range from $-1$ to $1$.
2. Run each plan through the model from the real $p$ and $v$. Its cost is

$$\sum_{k=0}^{H-1} \left( (p_k - \text{track}[t + k])^2 + \lambda \, a_k^2 \right)$$

   where $p_k$ is the imagined place after push $k$. Past the end of `track` its last number is used again and again.
3. Take the `E` cheapest plans (equal cost: the lower `j`). For each of the `H` pushes, `mean` becomes their mean and `sd` their standard deviation, dividing by `E`.

After the last round the cart really does the push `mean[0]`.

**Between seconds.** Before the first second `mean` is all zeros. For the next second `mean` moves one place to the left and gets a 0 at the end. In every second `sd` starts again as `sd0` everywhere. The same `draws` are used in every second.

**Write `follow_runner(p, v, track, gust, grip, lam, sd0, keep, draws)`.** `keep` is `E` and `draws` has shape `(I, N, H)`. Return two arrays of length `T`: the pushes done and the real places after each second. Large cases need all plans moved at once.
