Ghat par ek counter light beam se log ginta hai. Wo kabhi exact nahi hota, aur kuch din kharab rehta hai aur kuch nahi deta. Ghat ke master ko phir bhi **har** din ki ek value chahiye, aur saath mein ye ki wo value kitni pakki hai.

Counter ke peeche do chhupe numbers din dar din chalte hain: asli **level** aur **trend**, yaani uska roz ka badlaav. Inhe ek column $z_t$ mein likho (pehle level, phir trend), aur $F$ wo table hai jiski rows $(1, 1)$ aur $(0, 1)$ hain:

$$z_t = F z_{t-1} + w_t, \quad y_t = \text{level}_t + e_t$$

Yaani naya level purana level plus trend hai, aur trend wahi rehta hai. $w_t$ ke chhote jhatkon ka mean 0 hai aur wo independent hain: level wale ka variance `shake` hai, trend wale ka `bend`. Reading $y_t$ mein error $e_t$ hai, mean 0 aur variance `noise`. Saare errors normal hain.

Hamara bharosa ek mean $\mu$ (2 numbers: $\mu_0$ level ka, $\mu_1$ trend ka) aur ek covariance table $P$ (2 by 2) hai. **Din 0 ki reading se pehle** $\mu = (\text{level0}, \text{trend0})$ hai aur $P$ ke diagonal par dono jagah `spread` hai, baaki 0. Neeche ka har step dono ko badalta hai; prime nayi value dikhata hai, jise agla step leta hai.

**1. Aage badho**, din 0 ko chhodkar har din, counter kharab ho tab bhi. $Q$ ke diagonal par `shake` aur `bend` hain, baaki 0:

$$\mu' = F \mu, \quad P' = F P F^\top + Q$$

**2. Sudhaaro**, sirf jis din reading ho. $v = y_t - \mu_0$ (hairani), $s = P_{00} + \text{noise}$ (uska variance) aur $k = P_{:,0} / s$ ($P$ ka pehla column divided by $s$) ke saath:

$$\mu' = \mu + k \cdot v, \quad P' = P - s \cdot k k^\top$$

**Model kitna fit hai.** Har reading apni hairani ki normal density ka log jodti hai, natural log ke saath. Kharab din kuch nahi jodta:

$$\log L = -\frac{1}{2} \sum_{\text{readings}} \left( \log(2 \pi s) + \frac{v^2}{s} \right)$$

**`follow_counter(readings, level0, trend0, spread, shake, bend, noise)` likho.** `readings` 1-D float array hai; kharab din `np.nan` hai. Teen cheezein return karo: har din ke ant ka maana hua level $\mu_0$ (float array), har din ke ant ka uska variance $P_{00}$ (float array), aur $\log L$ (ek bhi reading na ho to 0). Input ko mat badalna.
