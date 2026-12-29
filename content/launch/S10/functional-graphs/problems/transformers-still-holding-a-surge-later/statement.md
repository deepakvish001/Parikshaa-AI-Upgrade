Count how many transformers hold a surge at a given minute.

- `n` transformers; transformer `i` sends everything it holds to `to[i]` (maybe itself).
- At minute `0` **every** transformer holds a surge.
- Each minute all surges move at once, from `i` to `to[i]`. Surges arriving at the same transformer join into one.

You get `q` questions. **For each number `k`, tell how many transformers hold a surge at minute `k`.**

Write the function `liveTransformers(n, to, ks)` (in Python and C: `live_transformers`) that returns one answer for each question, in order.
