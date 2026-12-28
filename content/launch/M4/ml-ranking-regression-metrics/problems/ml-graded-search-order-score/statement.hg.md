Vijayawada ki ek achaar ki dukaan online bechti hai. Purani searches ke liye ek chakhne wale ne har achaar ko **grade** diya: 0 matlab "ye to maanga hi nahi tha", bada grade matlab behtar match. App ke model ne har achaar ko **score** diya, aur app sabse zyada score wale achaar pehle dikhati hai. Maalik poochta hai: ye order kitna achha hai?

Grade $g$ wale achaar ke $2^g - 1$ points hain. Neeche ki jagahein kam dekhi jaati hain, isliye jagah $j$ (**1** se gini hui) ke points $\log_2(j + 1)$ se divide hote hain. $g_j$ jagah $j$ wale achaar ka grade hai, aur search mein $m$ achaar hain:

$$\text{DCG}(k) = \sum_{j=1}^{\min(k, m)} \frac{2^{g_j} - 1}{\log_2(j + 1)}$$

**Ideal** DCG, $\text{IDCG}(k)$, wo sabse badi DCG(k) hai jo search ke **saare** $m$ achaar ka koi bhi order de sakta hai. Tab

$$\text{NDCG}(k) = \frac{\text{DCG}(k)}{\text{IDCG}(k)}$$

Ideal 0 ho to dikhane layak kuch tha hi nahi, aur NDCG `0.0` hai.

**`order_score(scores, grades, k)` likho.** Dono ek hi shape `(q, m)` ki matrices hain: ek row ek search, ek column ek achaar. Barabar score wale achaar mein **chhota column index pehle** dikhta hai. `k`, `m` se bada ho sakta hai. Shape `(q,)` ke do arrays return karo: har search ki DCG aur NDCG. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
