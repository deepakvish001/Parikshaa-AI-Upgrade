Monsoon mein ek clinic ki helpline par ek ghante mein average `rate` calls aati hain. Calls ek ek karke, kisi bhi pal aati hain, aur ek call doosri ko zyada ya kam sambhav nahi banati. Hum `hours` ghante phone dekhte hain.

Itne samay mein calls ki average ginti $\mu = \text{rate} \cdot \text{hours}$ hai. Theek $j$ calls ka chance hai

$$P(K = j) = \frac{\mu^j}{j!} \cdot e^{-\mu}$$

Yahan $j! = 1 \cdot 2 \cdots j$ hai aur $0! = 1$, aur $e = 2.718...$ natural logarithm ka base hai. $\mu = 0$ ho to $0^0 = 1$ maano: pakka 0 calls.

**`call_chances(rate, hours, k)` likho.** `rate` aur `hours` floats hain aur `k` un ginti ka 1-D integer array jinke baare mein poocha hai. `k` jitne lambe do float arrays return karo:

- **theek** `k[i]` calls ka chance, $P(K = k_i)$;
- **zyada se zyada** `k[i]` calls ka chance, $P(K \le k_i)$, jisme khud `k[i]` bhi shaamil hai.

$\mu$ 10000 tak bada ho sakta hai, aur jawab tab bhi sahi hone chahiye. `k` ko mat badalna.
