Ek food app vaada karti hai ki delivery mein average `claim` minutes lagte hain. Tum `n` deliveries ka time naapte ho aur unka mean theek `claim` nahi nikalta. Vaada galat hai, ya ye sirf kismat thi?

Purane anubhav se app ko pata hai ki ek delivery ka time kitna badalta hai: uska standard deviation `sigma` minutes hai. **Maan lo vaada sach hai.** Tab `n` alag deliveries ka mean `claim` ke aas paas failta hai, aur uska standard deviation sirf $\sigma / \sqrt{n}$ hota hai. Isliye pehle gino ki tumhara mean $\bar{x}$ claim se aise kitne kadam door hai:

$$z = \frac{\bar{x} - \text{claim}}{\sigma / \sqrt{n}}$$

Phir poochho: **agar vaada sach hota, to sirf kismat se mean kitni baar kam se kam itna door aata, kisi bhi taraf?** Yahi chance **p-value** hai. Chhoti p-value kehti hai "kismat aisa kam hi karti hai". $Z$ ko standard normal number maano (bell curve jiska mean 0 aur standard deviation 1 hai):

$$p = P(|Z| \ge |z|)$$

Python mein bell ki tail taiyaar milti hai: $a \ge 0$ ke liye `math.erfc(a / math.sqrt(2))` hi $P(|Z| \ge a)$ hai, dono taraf pehle se gini hui.

**`off_claim(minutes, claim, sigma)` likho.** `minutes` 1-D float array hai. `z` aur `p` return karo. `z` apna sign rakhta hai: deliveries claim se tez thi to wo negative hai.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
