A chess club has old games without names. A program must guess which of `K` members played a game, and all it sees is the opening. The club has a table of games whose player is known: `N[y, x]` is the number of games of member `y` with opening `x`. Treat the table as the full truth: a game has player `y` and opening `x` with chance

$$P(y, x) = \frac{N_{yx}}{\sum_{u,v} N_{uv}}$$

Two numbers belong to this table:

- `err`: the smallest chance of a wrong guess that any rule "opening → member" can have.
- `H`: the entropy of the player when the opening is known, in **bits** (log base 2, and $0 \log 0 = 0$):

$$H = -\sum_{y,x} P(y, x) \log_2 P(y \mid x)$$

The club reports only `K` and `H` to the head office, not the table. The head office thinks of **every** table with `K` members, with any number of openings and any chances (not only whole games), that has exactly this `H`. Among all of them:

- `low` is the smallest possible value of `err`,
- `high` is the largest possible value of `err`.

**Write `error_facts(N)`.** `N` is a `(K, R)` float array of whole numbers. Return `H, err, low, high`. Every member has at least one game, but an opening may have none; such an opening never happens. Do not change `N`.
