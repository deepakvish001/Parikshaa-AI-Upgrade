An app sorts SMS messages. People write `ok`, `okk` and `okay`, so comparing whole words fails. The app compares **pieces** instead: a piece is any `k` neighbouring characters of a message, spaces too. The message `ok ok` has four pieces of length 2: `ok`, `k␣`, `␣o`, `ok` (`␣` is the space).

Let $N_s(u)$ be how many times the piece $u$ stands in the message $s$, overlaps included. The raw likeness of two messages is

$$r(s, v) = \sum_{u} N_s(u) \cdot N_v(u)$$

Long messages would win only because they are long, so the app divides:

$$k(s, v) = \frac{r(s, v)}{\sqrt{r(s, s) \cdot r(v, v)}}$$

A message with fewer than `k` characters has no piece at all. Its likeness to every message, **itself too**, is 0.

**Write `message_likeness(texts, k)`.** `texts` is a list of `n` strings. Return the `(n, n)` float array with $k(s, v)$ for every pair. Every character counts as it is.

The program around your function reads the cases and prints the results.
