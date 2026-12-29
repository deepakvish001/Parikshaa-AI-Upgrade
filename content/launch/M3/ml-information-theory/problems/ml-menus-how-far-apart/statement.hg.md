Order table ki har do rows ke beech Jensen-Shannon distance lautao.

Har **row** ek restaurant, har **column** ek dish; bahut zeros. Har row ko uske sum se divide karke shares banao. Do rows $p$, $q$ ke liye:

$$m_i = \frac{p_i + q_i}{2}$$

$$d(p, q) = \sqrt{\frac{1}{2} \sum_{i=1}^{k} p_i \cdot \log_2 \frac{p_i}{m_i} + \frac{1}{2} \sum_{i=1}^{k} q_i \cdot \log_2 \frac{q_i}{m_i}}$$

Jis term me $p_i$ (ya $q_i$) 0 ho wo 0 gina jaata hai. To barabar shares par $d$ 0 aur koi dish common na ho to 1.

**`menu_distances(orders)` likho.** `orders` `(n, k)` integer array hai.

**`(n, n)` float array return karo** jisme `[a, b]` rows `a` aur `b` ki doori; kabhi `nan` nahi. Input ko mat badalna.

Table me 300 restaurants aur 700 dishes (lagbhag 45,000 pairs) ho sakte hain, har pair par dishes ka seedha Python loop bahut dheema hai. Aas paas ka program cases padhta hai aur results print karta hai.
