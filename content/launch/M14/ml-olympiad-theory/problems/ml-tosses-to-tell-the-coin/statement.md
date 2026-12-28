Two coins look the same. Coin A shows heads with chance `p`, coin B with chance `q`, and `p < q`. One of them is taken out of a bag: it is B with chance `s` and A with chance `1 - s`. It is tossed `n` times, `n` fixed before the first toss, and then somebody must say which coin it is.

The person knows `p`, `q`, `s` and sees the whole sequence of tosses. Any way of deciding is allowed. Let

$$e(n) = \text{the smallest possible chance of naming the wrong coin after } n \text{ tosses}$$

where the chance is over the draw from the bag and the tosses. With $n = 0$ one can only guess.

**Write `tosses_needed(p, q, s, delta)`.** All four are floats. Return three things:

- `n`, the smallest whole number $n \ge 0$ with $e(n) \le \text{delta}$;
- `k`, the smallest number of heads among those `n` tosses at which coin B is the likelier coin; if that never happens, `n + 1`;
- the error $e(n)$ for this `n`.

The answer `n` can be one million, so an exact sum over all smaller `n` is too slow, and a bell curve in place of the coins is not exact enough.
