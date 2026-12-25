The hostel has `n` rooms. Room `i` has a score `value[i]`, which may be negative. There are `m` **buddy links**, each joining two different rooms.

The warden may do this **move** any number of times: pick a buddy link and any whole number `k` (it may be negative), then add `k` to the scores of **both** rooms of that link.

The warden wants every score to become `0`. If needed, he may first create **one** new link between two different rooms.

**Find the smallest number of new links, `0` or `1`, with which all scores can become `0`.** If even one new link is not enough, the answer is `-1`.

Write the function `oneLink(n, value, edges)` (in Python and C: `one_link`). In `value`, index `0` is room `1`. `edges` holds pairs of room numbers from `1` to `n` (in C, two arrays `a` and `b` and their length `m`).
