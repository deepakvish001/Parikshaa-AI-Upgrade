There are `n` rooms; room `i` has a score `value[i]`, which may be negative. There are `m` **buddy links**, each joining two different rooms; the rooms need not all be connected. A **move** picks a link and any whole number `k` (maybe negative), then adds `k` to the scores of **both** rooms of that link. You may make any number of moves.

You may first create **one** new link between two different rooms.

**Find the smallest number of new links, `0` or `1`, with which all scores can become `0`.** If even one new link is not enough, the answer is `-1`.

Write the function `oneLink(n, value, edges)` (in Python and C: `one_link`). In `value`, index `0` is room `1`. `edges` holds pairs of room numbers from `1` to `n` (in C, two arrays `a` and `b` and their length `m`).
