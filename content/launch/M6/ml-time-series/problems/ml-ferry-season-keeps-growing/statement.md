Forecast monthly passengers of several routes with Holt-Winters and multiplicative seasons, since busy months grow in proportion (a festival month is always about "1.4 times a usual month").

For one route let $y_t$ be the passengers of month $t$, with months from 0, and $m$ the length of the season. Keep a level $l$, trend $b$ and factors $S_0, \ldots, S_{m-1}$; month $t$ uses factor $t \bmod m$.

**Start.** With $A$, $B$ the means of the first and the next $m$ months:

$$l = A, \quad b = \frac{B - A}{m}, \quad S_i = \frac{y_i}{A}$$

**Every month** $t = m, \ldots, n-1$, with $i = t \bmod m$, primes being new values:

$$\hat{y}_t = (l + b) \cdot S_i$$

$$l' = \alpha \cdot \frac{y_t}{S_i} + (1 - \alpha)(l + b)$$

$$b' = \beta \cdot (l' - l) + (1 - \beta) \cdot b$$

$$S_i' = \gamma \cdot \frac{y_t}{l'} + (1 - \gamma) \cdot S_i$$

**After the last month**, $h = 1, 2, \ldots$ ahead:

$$\hat{y}_{n-1+h} = (l + h \cdot b) \cdot S_{(n-1+h) \bmod m}$$

**Write `season_ahead(counts, m, alpha, beta, gamma, steps)`.** `counts` is a 2-D float array, a row per route, a column per month; every route has its own level, trend and factors. **Return two float arrays:**

- `ahead`, shape `(routes, steps)`: the next `steps` guesses, not rounded, a guess below 0 left as is;
- `miss`, shape `(routes,)`: the mean of $|y_t - \hat{y}_t|$ over $t = m, \ldots, n-1$.

Do not change the input.
