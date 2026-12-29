Choose a ridge penalty by cross-validation, and score the method both the honest (nested) way and the easy way.

`x[i]` and `y[i]` are whole numbers, possibly negative. The guess is $w \cdot x$. For a set $T$ of days and a penalty (**brake**) $\lambda \ge 0$:

$$w(T, \lambda) = \frac{\sum_{i \in T} x_i y_i}{\lambda + \sum_{i \in T} x_i^2}$$

If the bottom is 0, the slope is `0`. The **miss** of day $i$ is $(y_i - w x_i)^2$. Day `i` is in pile `fold[i]`, one of `k` piles.

**Honest way.** For each pile $o$, the judge:

1. Put pile $o$ away. For each brake $\lambda$ and each other pile $v \ne o$, learn the slope from all days that are in neither $o$ nor $v$, and add up the misses of the days in $v$. Add this over all $v \ne o$ and divide by the number of days outside pile $o$. This is the inner error of $\lambda$.
2. Pick a brake by the **choice rule**.
3. Learn the slope with it from **all** days outside pile $o$, and add up the misses of the days in $o$.

The honest score is the sum of step 3 over all piles, divided by `n`.

**Easy way.** For each brake and each pile $v$, learn from all days outside $v$ and add up the misses of the days in $v$. The sum over all piles divided by `n` is the brake's easy error. Pick one brake by the choice rule. The easy score is its easy error.

**Choice rule.** Let $E$ be the smallest error among the brakes. Of all brakes with error at most $E + 0.000001$, pick the **largest brake**.

**Write `honest_choice(x, y, fold, k, brakes)`.** All arrays are 1-D integer arrays. **Return four things:** the 1-D array of picked brakes for piles `0` to `k - 1`, the honest score, the brake of the easy way, and the easy score. Do not change the inputs. One case can have 40,000 days, 50 piles and 100 brakes.
