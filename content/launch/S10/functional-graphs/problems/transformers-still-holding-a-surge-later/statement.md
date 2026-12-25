A storm hits the board's network of `n` transformers. Transformer `i` sends everything it holds to transformer `to[i]` (it may be `i` itself).

At minute `0` **every** transformer holds a surge. In each minute, all surges move at the same time, each from its transformer `i` to `to[i]`. Surges that arrive at the same transformer join into one.

You get `q` questions. **For each number `k`, tell how many transformers hold a surge at minute `k`.**

Write the function `liveTransformers(n, to, ks)` (in Python and C: `live_transformers`) that returns one answer for each question, in order.
