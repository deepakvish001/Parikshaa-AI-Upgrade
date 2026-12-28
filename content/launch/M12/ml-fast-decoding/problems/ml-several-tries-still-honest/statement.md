The big model wants to draw the next token from its chances $p$. A cheap draft model with chances $q$ makes guesses, and we keep one if we can. With **one** guess it often fails, so we draw up to `m` guesses from $q$, each independent of the others, and try them in turn.

**The honest way.** Start with the target $T = p$. For each guess $x$:

- keep it with chance $\min(1, T_x / q_x)$; if it is kept, it is the answer and we stop;
- if it is refused, the target changes to what is still missing. With $r_y = \max(0, T_y - q_y)$ for every token $y$, the new target is

$$T_y = \frac{r_y}{\sum_z r_z}$$

If all `m` guesses are refused, the answer is drawn from the last target. In this way the answer has exactly the chances $p$, whatever $q$ is.

**The hasty way.** Many programs forget to change the target: every guess is tested against $p$ itself, with chance $\min(1, p_x / q_x)$, and if all are refused, the answer is drawn from $p$. Its answer has other chances, $b$.

**Write `many_tries(p_count, q_count, m)`.** The two arrays hold `V` whole numbers from 0; divide each by its own sum to get $p$ and $q$. Return, as exact chances and not by simulation:

1. the chance that the honest way keeps one of its `m` guesses;
2. an array of length `V`: for each token, the chance that the honest way **keeps it as a guess** (the draw at the end does not count);
3. how wrong the hasty way is: $\frac{1}{2} \sum_y |b_y - p_y|$.

If nothing is missing after a guess (all $r_y = 0$), that guess was kept for certain, and no later one is needed. `V` and `m` can both be large: going over all tokens again for each guess is too slow. Do not change the inputs.
