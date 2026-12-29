Find the smallest number of tosses after which the best possible guess between two coins is wrong rarely enough.

**Write `tosses_needed(p, q, s, delta)`.** All floats. Coin A shows heads with chance `p`, coin B with `q`, `p < q`. The coin is B with chance `s` and A with chance `1 - s`. It is tossed `n` times (fixed in advance), then someone who knows `p`, `q`, `s` and the whole sequence names the coin, by any method.

$$e(n) = \text{the smallest possible chance of naming the wrong coin after } n \text{ tosses}$$

over the draw and the tosses. With $n = 0$ one can only guess.

**Return three things:**

- `n`, the smallest whole $n \ge 0$ with $e(n) \le \text{delta}$;
- `k`, the smallest number of heads among the `n` tosses at which coin B is likelier; if never, `n + 1`;
- the error $e(n)$ for this `n`.

`n` can be one million: an exact sum over all smaller `n` is too slow, and a bell curve approximation is not exact enough.
