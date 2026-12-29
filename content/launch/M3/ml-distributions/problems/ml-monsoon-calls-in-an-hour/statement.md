Return exact and cumulative Poisson probabilities for the asked counts.

Calls arrive one at a time, independently, at `rate` calls an hour, for `hours` hours. With $\mu = \text{rate} \cdot \text{hours}$:

$$P(K = j) = \frac{\mu^j}{j!} \cdot e^{-\mu}$$

($j! = 1 \cdot 2 \cdots j$, $0! = 1$, $e = 2.718...$). When $\mu = 0$ take $0^0 = 1$: surely 0 calls.

**Write `call_chances(rate, hours, k)`.** `rate`, `hours` are floats; `k` a 1-D integer array of counts.

**Return two float arrays as long as `k`:**

- $P(K = k_i)$, exactly `k[i]` calls;
- $P(K \le k_i)$, at most `k[i]`, counting `k[i]`.

$\mu$ can be as large as 10000, and the answers must still be right. Do not change `k`.
