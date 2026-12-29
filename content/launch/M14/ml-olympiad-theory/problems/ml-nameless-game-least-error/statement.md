From a table of player-by-opening counts, compute the entropy, the best possible error, and the range of errors any table with that entropy could have.

**Write `error_facts(N)`.** `N` is a `(K, R)` float array of whole numbers: `N[y, x]` is the number of games of member `y` with opening `x`. A game has chance

$$P(y, x) = \frac{N_{yx}}{\sum_{u,v} N_{uv}}$$

- `err`: the smallest chance of a wrong guess by any rule "opening → member".
- `H`: entropy of the player given the opening, in **bits** (log base 2, and $0 \log 0 = 0$):

$$H = -\sum_{y,x} P(y, x) \log_2 P(y \mid x)$$

Over **every** table with `K` members, any number of openings and any chances (not only whole games) with exactly this `H`:

- `low`: the smallest possible `err`,
- `high`: the largest possible `err`.

**Return `H, err, low, high`.** Every member has at least one game; an opening may have none and never happens. Do not change `N`.
