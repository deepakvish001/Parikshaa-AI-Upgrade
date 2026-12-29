DCG aur NDCG se score karo ki ranking kitni achhi hai. Har achaar ka ek **grade** hai (0 matlab "jo maanga tha wo nahi", bada matlab behtar) aur model ka ek **score**; sabse bade score wale pehle dikhte hain.

Grade $g$ wale achaar ke $2^g - 1$ points hain, aur jagah $j$ (**1** se gini) ke points $\log_2(j + 1)$ se bhaag hote hain. $g_j$ jagah $j$ ka grade hai, aur search mein $m$ achaar:

$$\text{DCG}(k) = \sum_{j=1}^{\min(k, m)} \frac{2^{g_j} - 1}{\log_2(j + 1)}$$

**Ideal** DCG, $\text{IDCG}(k)$, wo sabse bada DCG(k) hai jo search ke **saare** $m$ achaaron ke kisi bhi kram se mil sake. Phir

$$\text{NDCG}(k) = \frac{\text{DCG}(k)}{\text{IDCG}(k)}$$

Ideal 0 ho to NDCG `0.0` hai.

**`order_score(scores, grades, k)` likho.** Dono `(q, m)` shape ke matrices hain: har row ek search, har column ek achaar. Barabar score wale **chhote column index pehle** dikhte hain. `k`, `m` se bada ho sakta hai. `(q,)` shape ke **do arrays return karo**: har search ka DCG aur NDCG. Inputs mat badalna.
