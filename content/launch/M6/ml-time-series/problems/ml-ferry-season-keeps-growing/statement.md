A ferry company runs several routes to an island. Every year brings more passengers, and the busy months grow **in proportion**: a festival month is always about "1.4 times a usual month". The company wants the next months of every route.

For one route let $y_t$ be the passengers of month $t$, with months from 0, and $m$ the length of the season. Three things are kept: a level $l$, a trend $b$ (growth a month) and $m$ season factors $S_0, \ldots, S_{m-1}$. Month $t$ uses the factor of place $t \bmod m$.

**Start.** With $A$ the mean of the first $m$ months and $B$ the mean of the next $m$ months:

$$l = A, \quad b = \frac{B - A}{m}, \quad S_i = \frac{y_i}{A}$$

**Every month** $t = m, m+1, \ldots, n-1$, in this order, with $i = t \bmod m$. Primes mark the new values:

$$\hat{y}_t = (l + b) \cdot S_i$$

$$l' = \alpha \cdot \frac{y_t}{S_i} + (1 - \alpha)(l + b)$$

$$b' = \beta \cdot (l' - l) + (1 - \beta) \cdot b$$

$$S_i' = \gamma \cdot \frac{y_t}{l'} + (1 - \gamma) \cdot S_i$$

$\hat{y}_t$ is the guess made before month $t$ was seen; $\alpha, \beta, \gamma$ say how fast each part learns.

**After the last month**, the guess for $h$ months ahead, $h = 1, 2, \ldots$, is

$$\hat{y}_{n-1+h} = (l + h \cdot b) \cdot S_{(n-1+h) \bmod m}$$

**Write `season_ahead(counts, m, alpha, beta, gamma, steps)`.** `counts` is a 2-D float array with one row for each route and one column for each month. Every route has its own level, trend and factors. Return two float arrays:

- `ahead`, of shape `(routes, steps)`: the guesses for the next `steps` months. Do not round them, and leave a guess below 0 as it is;
- `miss`, of shape `(routes,)`: the mean of $|y_t - \hat{y}_t|$ over the months $t = m, \ldots, n-1$.

Do not change the input.
