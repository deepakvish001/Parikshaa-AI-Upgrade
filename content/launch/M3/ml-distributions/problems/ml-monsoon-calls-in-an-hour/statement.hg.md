Poochhe gaye counts ke liye exact aur cumulative Poisson probabilities lautao.

Calls ek ek karke, independent, `rate` calls per hour se aati hain, `hours` ghante tak. $\mu = \text{rate} \cdot \text{hours}$ lekar:

$$P(K = j) = \frac{\mu^j}{j!} \cdot e^{-\mu}$$

($j! = 1 \cdot 2 \cdots j$, $0! = 1$, $e = 2.718...$). $\mu = 0$ par $0^0 = 1$ maano: pakka 0 calls.

**`call_chances(rate, hours, k)` likho.** `rate`, `hours` floats; `k` counts ka 1-D integer array.

**`k` jitne lambe do float arrays return karo:**

- $P(K = k_i)$, theek `k[i]` calls;
- $P(K \le k_i)$, zyada se zyada `k[i]`, `k[i]` gina hua.

$\mu$ 10000 tak ho sakta hai, aur jawab phir bhi sahi hone chahiye. `k` ko mat badalna.
