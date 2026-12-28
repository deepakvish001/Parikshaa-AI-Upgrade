Ek food app logon ke ek group ko orange "Order" button dikhati hai aur doosre group ko hara. Group A mein `shown_a` mein se `orders_a` logon ne order kiya; group B mein `shown_b` mein se `orders_b` ne. Dono hisse, $\hat{p}_A$ aur $\hat{p}_B$, lagbhag kabhi barabar nahi hote. Kya farq kismat se zyada hai?

**Maan lo rang se kuch nahi badalta.** Tab dono groups ka order rate ek hi hai, aur uska sabse achha andaza saare logon ko milakar banta hai:

$$\hat{p} = \frac{\text{orders}_A + \text{orders}_B}{\text{shown}_A + \text{shown}_B}$$

Aisa maanne par dono hisson ka farq kismat se itne standard error ke saath hilta hai

$$se = \sqrt{\hat{p}\,(1 - \hat{p}) \left( \frac{1}{\text{shown}_A} + \frac{1}{\text{shown}_B} \right)}$$

aur hum farq ko inhi kadmon mein naapte hain: $z = (\hat{p}_B - \hat{p}_A) / se$. P-value wo chance hai ki standard normal number $Z$ (bell curve jiska mean 0 aur standard deviation 1 hai) 0 se kisi bhi taraf kam se kam itna door ho, $P(|Z| \ge |z|)$. $a \ge 0$ ke liye `math.erfc(a / math.sqrt(2))` hi $P(|Z| \ge a)$ deta hai.

**`compare_rates(orders_a, shown_a, orders_b, shown_b)` likho.** Chaaron whole numbers hain. `z` aur p-value return karo. B ka hissa zyada ho to `z` positive hai. Agar dono groups mein kisi ne order nahi kiya, ya sabne kiya, to `se` 0 hai aur koi farq hai hi nahi: `0` aur `1` return karo.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
