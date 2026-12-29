Scores ki har row ke softmax shares lautao, aur `V` ki disha me scores hilne par har share kitni tezi se hilta hai.

Dish $i$ ka **share**:

$$p_i = \frac{\exp(z_i / \tau)}{\sum_j \exp(z_j / \tau)}$$

jahan score $z_i$ aur temperature $\tau > 0$. Saare scores speed $v_i$ se hilte hain, to chhote time $\epsilon$ baad $z + \epsilon v$ hain. Nikaalo

$$c_i = \frac{d}{d\epsilon}\, p_i(z + \epsilon v) \quad \text{at } \epsilon = 0$$

**`shares_and_change(Z, V, tau)` likho.** `Z` aur `V` shape `(n, k)` ke float arrays hain; har row ek alag screen, apne `k` dishes ke saath. `tau` saari rows ka ek float.

**Shape `(n, k)` ke do arrays return karo:** shares, aur speeds $c$.

Ek screen me 20000 dishes ho sakti hain, to dish guna dish table memory me nahi aati. Scores 1000 tak ho sakte hain. Inputs ko mat badalna. Aas paas ka program cases padhta hai aur results print karta hai.
