Pick the best of `k` recipes by successive halving, serve the winner, and compute the regret.

**Write `taste_and_serve(table, means, budget, horizon)`.** `table[a][j]` is the mark plate `j` (from 0) of recipe `a` gets; each recipe uses its plates in order. In all `horizon` plates are cooked, at most `budget` of them for tasting.

Let $L$ be the number of rounds to go from `k` recipes to 1 when a round with $s$ recipes keeps $\lceil s/2 \rceil$. So 5 go 5, 3, 2, 1 and $L = 3$.

In a round with $s$ recipes left:

1. Each gets the same number of **new** tasting plates:

$$n = \left\lfloor \frac{\text{budget}}{s \cdot L} \right\rfloor$$

2. Compare by the average mark over **all tasting plates so far**, earlier rounds too.
3. Keep the best $\lceil s/2 \rceil$. Averages within `1e-9` are equal; the lower recipe number stays.

All plates left after tasting are cooked with the winner. With one recipe there is no tasting.

**Regret**: sum over all `horizon` plates of (best true average − true average of that plate's recipe), from `means`, which you never use to choose.

**Return the winner, an array of plates cooked of each recipe (tasting and serving), and the regret.** Do not change the inputs.
