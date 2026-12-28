Mez par ink powder chhote chhote dheron mein pada hai. Dher $i$ position $x_i$ par hai aur uska weight $a_i$ hai. Hum chahte hain ki wo ek doosre pattern jaisa ho jaaye, jisme position $y_j$ par weight $b_j$ hai. Sirf **hisse** maayne rakhte hain: sabse pehle har taraf ko uske apne total se divide kiya jaata hai, isliye dono ka weight 1 hai.

Ek plan batata hai ki har $x_i$ se har $y_j$ tak kitna powder jaata hai. Use $T_{ij} \ge 0$ kaho. Saara powder nikalta hai aur har target theek poora bharta hai:

$$\sum_{j} T_{ij} = \frac{a_i}{\sum a}, \qquad \sum_{i} T_{ij} = \frac{b_j}{\sum b}$$

Do alag daamon par plan ki sabse kam cost nikalo:

$$W_1 = \min_{T} \sum_{i,j} T_{ij} \, |x_i - y_j|, \qquad W_2 = \sqrt{\min_{T} \sum_{i,j} T_{ij} \, (x_i - y_j)^2}$$

**`shift_cost(x, a, y, b)` likho.** `x` aur `a` ka shape `(n,)` hai, `y` aur `b` ka shape `(m,)`. Positions floats hain, kisi bhi kram mein, aur ek hi position kai baar aa sakti hai. Weights whole numbers hain; weight 0 ho sakta hai, par har taraf ka total 0 se zyada hai. $W_1$ aur $W_2$ return karo. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
