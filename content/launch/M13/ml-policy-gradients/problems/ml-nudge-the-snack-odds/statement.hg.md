School fair ki ek screen har visitor ko `k` snacks mein se ek suggest karti hai. Wo visitor ke baare mein `d` numbers dekhti hai (kitni bhookh hai, din kitna garam hai, waghairah), yaani row $s$. Snack $j$ ki apni weights ki row $\theta_j$ hai, aur screen in chances se snack chunti hai:

$$\pi_j(s) = \frac{\exp(\theta_j \cdot s)}{\sum_{m} \exp(\theta_m \cdot s)}$$

`n` visitors ke baad ek log bacha hai: screen ne kya dekha, kaunsa snack $a_i$ suggest kiya, aur usse kitne points $G_i$ mile. Points negative bhi ho sakte hain. Weights ko is number se parkha jaata hai:

$$J(\theta) = \frac{1}{n} \sum_{i=1}^{n} G_i \cdot \log \pi_{a_i}(s_i)$$

Log natural hai. Visitors ka log waisa hi rehta hai; sirf weights hil sakte hain.

**`nudge(theta, seen, picks, points)` likho.** `theta` ka shape `(k, d)` hai, `seen` ka `(n, d)`, aur `picks` aur `points` ki lambai `n` hai. $J$ aur uska gradient return karo: `(k, d)` shape ka array jisme row `j` aur column `c` par $\partial J / \partial \theta_{jc}$ ho. Pehle gradient kaagaz par nikalo. Score $\theta_j \cdot s$ hazaaron mein ho tab bhi dono sahi hone chahiye. Inputs ko mat badalna.
