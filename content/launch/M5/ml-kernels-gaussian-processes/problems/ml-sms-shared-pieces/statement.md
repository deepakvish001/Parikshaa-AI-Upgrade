Measure how alike every pair of messages is by the pieces they share. People write `ok`, `okk` and `okay`, so whole words are not compared. A **piece** is any `k` neighbouring characters, spaces too. `ok ok` has four pieces of length 2: `ok`, `k␣`, `␣o`, `ok` (`␣` is the space).

Let $N_s(u)$ be how many times the piece $u$ stands in message $s$, overlaps included. The raw likeness is

$$r(s, v) = \sum_{u} N_s(u) \cdot N_v(u)$$

and the likeness is

$$k(s, v) = \frac{r(s, v)}{\sqrt{r(s, s) \cdot r(v, v)}}$$

A message with fewer than `k` characters has no piece at all. Its likeness to every message, **itself too**, is 0.

**Write `message_likeness(texts, k)`.** `texts` is a list of `n` strings. **Return the `(n, n)` float array** with $k(s, v)$ for every pair. Every character counts as it is.
