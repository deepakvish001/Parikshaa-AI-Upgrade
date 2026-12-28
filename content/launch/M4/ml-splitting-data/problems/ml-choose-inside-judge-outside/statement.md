A juice counter in Nashik guesses its extra sale from the weather. `x[i]` says how many degrees day `i` was warmer than usual, `y[i]` how many glasses more than usual were sold. Both can be negative. The guess is $w \cdot x$. For a set $T$ of days and a **brake** $\lambda \ge 0$ that keeps the slope small, the slope is

$$w(T, \lambda) = \frac{\sum_{i \in T} x_i y_i}{\lambda + \sum_{i \in T} x_i^2}$$

If the bottom is 0, the slope is `0`. The **miss** of day $i$ is $(y_i - w x_i)^2$.

The days are already dealt into `k` piles: day `i` is in pile `fold[i]`. The brake must be chosen from the list `brakes`, and the owner also wants to know how well the whole method works. If a pile helps to choose the brake and then judges it, the result looks too good. So do both of these:

**Honest way.** For each pile $o$, which will be the judge:

1. Put pile $o$ away. For each brake $\lambda$ and each other pile $v \ne o$, learn the slope from all days that are neither in $o$ nor in $v$, and add up the misses of the days in $v$. Add this over all $v \ne o$ and divide by the number of days outside pile $o$. This is the inner error of $\lambda$.
2. Pick a brake by the **choice rule** below.
3. Learn the slope with this brake from **all** days outside pile $o$, and add up the misses of the days in $o$.

The honest score is the sum of step 3 over all piles, divided by `n`.

**Easy way.** For each brake and each pile $v$, learn from all days outside $v$ and add up the misses of the days in $v$. The sum over all piles divided by `n` is the easy error of the brake. Pick one brake by the choice rule. The easy score is its easy error.

**Choice rule.** Let $E$ be the smallest error among the brakes. Of all brakes with an error of at most $E + 0.000001$, pick the **largest brake**.

**Write `honest_choice(x, y, fold, k, brakes)`.** All arrays are 1-D integer arrays. Return four things: the 1-D array of the picked brakes for piles `0` to `k - 1`, the honest score, the brake of the easy way, and the easy score. Do not change the inputs. One case can have 40,000 days, 50 piles and 100 brakes.

The program around your function reads the cases and prints the results.
