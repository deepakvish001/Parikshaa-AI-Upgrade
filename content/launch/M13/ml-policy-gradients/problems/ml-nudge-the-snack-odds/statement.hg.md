Suggestions aur points ke log se policy-gradient objective aur weights ke hisaab se uska gradient nikaalo.

**`nudge(theta, seen, picks, points)` likho.** `theta` `(k, d)`: snack $j$ ke weights $\theta_j$. `seen` `(n, d)`: jo dikha, row $s$. `picks`, `points` length `n`: suggest kiya snack $a_i$ aur points $G_i$ (negative bhi).

$$\pi_j(s) = \frac{\exp(\theta_j \cdot s)}{\sum_{m} \exp(\theta_m \cdot s)}$$

$$J(\theta) = \frac{1}{n} \sum_{i=1}^{n} G_i \cdot \log \pi_{a_i}(s_i)$$

natural log ke saath. Log fixed rehta hai; sirf weights hilte hain.

**$J$ aur uska gradient return karo**, `(k, d)` array jisme row `j`, column `c` mein $\partial J / \partial \theta_{jc}$ ho. Pehle kaagaz par nikaalo. Jab score $\theta_j \cdot s$ hazaaron mein ho tab bhi dono sahi hone chahiye. Inputs ko mat badalna.
