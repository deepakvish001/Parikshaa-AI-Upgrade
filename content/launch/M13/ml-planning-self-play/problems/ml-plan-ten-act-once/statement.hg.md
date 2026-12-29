Camera cart ko runner ke saath chalna hai. Har second cross-entropy method se `H` pushes plan karo, sirf pehla chalao, aur phir se plan karo.

**`follow_runner(p, v, track, gust, grip, lam, sd0, keep, draws)` likho.** `p`, `v`: shuruaati jagah aur speed; `track`, `gust`: length `T`; `keep` `E` hai; `draws` `(I, N, H)`.

**Model:** $-1$ se $1$ tak ka push $a$:

$$v \leftarrow \text{grip} \cdot v + a, \qquad p \leftarrow p + v$$

(doosre rule mein naya $v$). **Asli** cart par second $t$ mein naye $v$ mein $\text{gust}_t$ bhi judta hai; planner hawa nahi jaanta, sirf har push se pehle asli $p$ aur $v$. `track[t]` second `t` ke baad runner ki jagah hai, `t = 0 … T-1` ke liye.

**Planning** `H` pushes ka `mean` aur `sd` rakhti hai. Har round `i = 0 … I-1` mein:

1. Plan `j` = `mean + sd * draws[i, j]`, har push $-1$ se $1$ mein clip.
2. Har plan ko asli $p$, $v$ se model mein chalao. Cost:

$$\sum_{k=0}^{H-1} \left( (p_k - \text{track}[t + k])^2 + \lambda \, a_k^2 \right)$$

 $p_k$ push $k$ ke baad ki socchi hui jagah hai. `track` ke aage uska aakhri number baar baar lo.
3. `E` sabse saste plans lo (tie: chhota `j`). `mean` aur `sd` unka mean aur standard deviation ban jaate hain (`E` se divide).

Phir `mean[0]` sach mein chalao.

**Seconds ke beech.** `mean` zeros se shuru; agle second ke liye ek jagah baayein khisakta hai, aakhir mein 0. `sd` har second `sd0` se dobara shuru. Har second wahi `draws` use hote hain.

**Chalaye gaye pushes aur har second ke baad asli jagah return karo** (length `T`). Bade cases mein saare plans ek saath chalane padte hain.
