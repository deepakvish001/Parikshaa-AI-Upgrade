Model ke kind aur data ke liye wo parameter lautao jo log likelihood sabse badi kare, aur wo maximum.

- `coin`: $x$ 1 ya 0, 1 ka chance $p$, 0 ka $1 - p$.
- `count`: $x$ poora number, chance $\lambda^x e^{-\lambda} / x!$, $\lambda \ge 0$ ($0^0 = 1$, $0! = 1$).
- `wait`: density $r e^{-r x}$, $r > 0$.
- `bell`: density $\frac{1}{\sqrt{2 \pi v}} e^{-(x - m)^2 / (2v)}$, centre $m$, variance $v > 0$.

Values independent hain, to

$$L = \sum_{i=1}^{n} \log f(x_i)$$

**`best_setting(kind, x)` likho.** `kind` chaar words me se ek, `x` 1-D float array.

**Ek list return karo: $L$ sabse bada karne wali setting, phir wo $L$.** Setting ek number $p$, $\lambda$ ya $r$ hai; `bell` ke liye do numbers, pehle $m$ phir $v$. Best setting `coin` ke liye 0 ya 1 aur `count` ke liye 0 ho sakti hai; chance 1 wali value $L$ me 0 jodti hai. Aas paas ka program cases padhta hai aur results print karta hai.
