Work out exactly what happens when a sampler tries up to `m` draft guesses from $q$ for a token whose true chances are $p$. The guesses are independent.

**The honest way.** Start with target $T = p$. For each guess $x$:

- keep it with chance $\min(1, T_x / q_x)$; if kept, it is the answer and we stop;
- if refused, the target becomes what is still missing: with $r_y = \max(0, T_y - q_y)$ for every token $y$,

$$T_y = \frac{r_y}{\sum_z r_z}$$

If all `m` are refused, the answer is drawn from the last target. The answer then has exactly the chances $p$, whatever $q$ is.

**The hasty way.** The target is never changed: every guess is tested against $p$ itself, with chance $\min(1, p_x / q_x)$, and if all are refused, the answer is drawn from $p$. Its answer has other chances, $b$.

**Write `many_tries(p_count, q_count, m)`.** The two arrays hold `V` whole numbers from 0; divide each by its own sum to get $p$ and $q$. Return, as exact chances and not by simulation:

1. the chance that the honest way keeps one of its `m` guesses;
2. an array of length `V`: for each token, the chance that the honest way **keeps it as a guess** (the draw at the end does not count);
3. how wrong the hasty way is: $\frac{1}{2} \sum_y |b_y - p_y|$.

If nothing is missing after a guess (all $r_y = 0$), that guess was kept for certain, and no later one is needed. `V` and `m` can both be large: going over all tokens again for each guess is too slow. Do not change the inputs.
