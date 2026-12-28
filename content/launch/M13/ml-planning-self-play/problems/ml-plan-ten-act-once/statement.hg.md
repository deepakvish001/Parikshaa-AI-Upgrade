Sports day par ek chhoti **camera cart** seedhi rail par runner ke saath chalti hai. Har second ke baad use wahin hona chahiye jahan runner hai. Uski jagah $p$ hai aur speed $v$. Ek second mein use $-1$ se $1$ tak ka dhakka $a$ milta hai:

$$v \leftarrow \text{grip} \cdot v + a, \qquad p \leftarrow p + v$$

doosre rule mein naya $v$ lagta hai. Ye cart ka **model** hai. Asli rail par hawa bhi hai: second $t$ mein number $\text{gust}_t$ bhi naye $v$ mein judta hai. Planner ko hawa ka pata nahi. Wo har dhakke se pehle sirf asli $p$ aur $v$ dekhta hai.

`track[t]` second `t` ke baad runner ki jagah hai, `t = 0 … T-1`. Har second cart aage ke `H` dhakkon ka plan banati hai, **sirf pehla dhakka** deti hai, dekhti hai ki asal mein kahan hai, aur phir plan banati hai.

**Ek second ki planning.** Planner ke paas `H` dhakkon ka andaaza `mean` hai aur `H` numbers ka phailaav `sd`. Har round `i = 0 … I-1` mein:

1. `N` plans banao: plan `j` hai `mean + sd * draws[i, j]`, phir har dhakka $-1$ se $1$ ki range mein kaat diya jaata hai.
2. Har plan ko asli $p$ aur $v$ se model mein chalao. Uski cost hai

$$\sum_{k=0}^{H-1} \left( (p_k - \text{track}[t + k])^2 + \lambda \, a_k^2 \right)$$

   yahan $p_k$ dhakke $k$ ke baad ki sochi hui jagah hai. `track` khatam hone ke baad uska aakhri number baar baar lagta hai.
3. Sabse saste `E` plans lo (cost barabar ho to chhota `j`). `H` mein se har dhakke ke liye `mean` unka mean ban jaata hai aur `sd` unka standard deviation, `E` se divide karke.

Aakhri round ke baad cart sach mein dhakka `mean[0]` deti hai.

**Do seconds ke beech.** Pehle second se pehle `mean` poora zeros hai. Agle second ke liye `mean` ek jagah baayein khisakta hai aur ant mein 0 aata hai. Har second mein `sd` phir se har jagah `sd0` se shuru hota hai. Har second mein wahi `draws` lagte hain.

**`follow_runner(p, v, track, gust, grip, lam, sd0, keep, draws)` likho.** `keep` hi `E` hai aur `draws` ki shape `(I, N, H)` hai. `T` lambai ke do arrays return karo: diye gaye dhakke aur har second ke baad ki asli jagah. Bade cases mein saare plans ek saath chalane padenge.
