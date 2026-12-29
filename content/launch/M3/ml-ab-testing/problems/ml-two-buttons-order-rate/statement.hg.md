Test karo ki do button colours ke order rates alag hain ya nahi.

Group A me `shown_a` me se `orders_a` ne order kiya; group B me `shown_b` me se `orders_b` ne. Colour se kuch nahi badalta maan lo to pooled rate:

$$\hat{p} = \frac{\text{orders}_A + \text{orders}_B}{\text{shown}_A + \text{shown}_B}$$

aur gap $\hat{p}_B - \hat{p}_A$ ka standard error:

$$se = \sqrt{\hat{p}\,(1 - \hat{p}) \left( \frac{1}{\text{shown}_A} + \frac{1}{\text{shown}_B} \right)}$$

Phir $z = (\hat{p}_B - \hat{p}_A) / se$. p-value standard normal $Z$ (mean 0, sd 1) ke liye $P(|Z| \ge |z|)$ hai. $a \ge 0$ par `math.erfc(a / math.sqrt(2))` $P(|Z| \ge a)$ deta hai.

**`compare_rates(orders_a, shown_a, orders_b, shown_b)` likho.** Chaaron poore numbers hain.

**`z` aur p-value return karo.** B zyada ho to `z` positive. Dono groups me kisi ne order na kiya ho, ya sabne, to `se` 0 hai: `0` aur `1` return karo. Aas paas ka program cases padhta hai aur results print karta hai.
