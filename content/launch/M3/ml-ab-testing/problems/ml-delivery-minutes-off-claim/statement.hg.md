Test karo ki naape gaye delivery times ka mean claim se alag hai ya nahi.

App kehta hai delivery average `claim` minute leti hai. Tum `n` deliveries naapte ho, aur ek delivery ka standard deviation `sigma` pata hai. Claim sahi ho to mean $\bar{x}$ `claim` ke aas paas $\sigma / \sqrt{n}$ standard deviation se phaila hota hai. To

$$z = \frac{\bar{x} - \text{claim}}{\sigma / \sqrt{n}}$$

**p-value** wo chance hai, claim sahi maan kar, ki mean itna ya zyada door ho, kisi bhi side. $Z$ standard normal (mean 0, sd 1) ho to:

$$p = P(|Z| \ge |z|)$$

$a \ge 0$ ke liye `math.erfc(a / math.sqrt(2))` $P(|Z| \ge a)$ deta hai, dono sides gini hui.

**`off_claim(minutes, claim, sigma)` likho.** `minutes` 1-D float array hai.

**`z` aur `p` return karo.** `z` ka sign rehta hai: deliveries claim se tez hon to negative. Aas paas ka program cases padhta hai aur results print karta hai.
