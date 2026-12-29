Bahut bade ya masked scores ke liye log-softmax aur mean loss nikaalo.

`Z` ka shape `(n, c)` hai:

$$L_{ik} = \log \frac{\exp(Z_{ik})}{\sum_{j} \exp(Z_{ij})}$$

Scores 10000 tak aur -10000 tak neeche ho sakte hain. **Allowed nahi** wali class ka score `-inf`: uska koi hissa nahi aur log share `-inf`. Baaki har log share aam finite number hai aur waise hi print hona chahiye.

`y` `(n,)` mein har row ki sahi class, 0 se, hamesha allowed. $y_i$ row $i$ ki sahi class:

$$\text{loss} = -\frac{1}{n} \sum_{i} L_{i, y_i}$$

**`log_shares(Z, y)` likho.** `(n, c)` shape ki **table $L$ aur mean loss return karo**. Inputs mat badalna.
