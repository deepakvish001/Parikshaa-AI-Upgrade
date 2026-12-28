In the monsoon a clinic's helpline gets on average `rate` calls an hour. The calls come one at a time, at any moment, and one call does not make another more or less likely. We watch the phone for `hours` hours.

The average number of calls in that time is $\mu = \text{rate} \cdot \text{hours}$. The chance of exactly $j$ calls is

$$P(K = j) = \frac{\mu^j}{j!} \cdot e^{-\mu}$$

Here $j! = 1 \cdot 2 \cdots j$ with $0! = 1$, and $e = 2.718...$ is the base of the natural logarithm. When $\mu = 0$ we take $0^0 = 1$: there are surely 0 calls.

**Write `call_chances(rate, hours, k)`.** `rate` and `hours` are floats and `k` is a 1-D integer array of counts we ask about. Return two float arrays as long as `k`:

- the chance of **exactly** `k[i]` calls, $P(K = k_i)$;
- the chance of **at most** `k[i]` calls, $P(K \le k_i)$, with `k[i]` itself counted.

$\mu$ can be as large as 10000, and the answers must still be right. Do not change `k`.
