Ek line par weighted points ke do sets ke beech Wasserstein distances $W_1$ aur $W_2$ nikaalo.

**`shift_cost(x, a, y, b)` likho.** Dher $i$ jagah $x_i$ (`x`, `(n,)`) par hai, weight $a_i$ (`a`). Target mein $y_j$ (`y`, `(m,)`) par weight $b_j$ (`b`) hai. Sirf **shares** matter karte hain: pehle har side ko uske apne total se divide karo, taaki dono ka wazan 1 ho.

Plan $T_{ij} \ge 0$ batata hai $x_i$ se $y_j$ kitna jaata hai:

$$\sum_{j} T_{ij} = \frac{a_i}{\sum a}, \qquad \sum_{i} T_{ij} = \frac{b_j}{\sum b}$$

Do keematon par sabse kam cost nikaalo:

$$W_1 = \min_{T} \sum_{i,j} T_{ij} \, |x_i - y_j|, \qquad W_2 = \sqrt{\min_{T} \sum_{i,j} T_{ij} \, (x_i - y_j)^2}$$

Positions floats hain, kisi bhi order mein, aur ek hi position kai baar aa sakti hai. Weights whole numbers hain; koi weight 0, ho sakta hai, par har side ka total 0 se upar hai.

**$W_1$ aur $W_2$ return karo.** Inputs ko mat badalna.
