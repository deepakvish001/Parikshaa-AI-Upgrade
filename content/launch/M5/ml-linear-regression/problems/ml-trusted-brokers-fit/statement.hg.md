Aisi rent line fit karo jisme har row utni gini jaaye jitna use dene wale broker ka trust hai. Har broker ka **trust** 0 se 100 tak hai, aur us broker ki har row utni gini jaati hai.

Row $i$ ka predicted rent $\hat{y}_i = w_0 + \sum_j w_j x_{ij}$ hai, aur weights ye jod sabse chhota karte hain:

$$\sum_i c_i \, (y_i - \hat{y}_i)^2$$

$y_i$ rent hai, $x_{ij}$ feature $j$, aur $c_i$ row ke broker ka trust. Trust 2 ka asar row do baar likhne jaisa hai, aur trust 0 ka use chhod dene jaisa. 0.25 jaisa trust bhi ho sakta hai.

**`trusted_fit(X, y, broker, trust)` likho.** `X` ka shape `(n, d)` hai, ones ka column nahi. `y` ka `(n,)`. `broker` mein har row ka broker number 0 se `b - 1` tak, aur `trust` ka shape `(b,)`. **Do arrays return karo:**

- `d + 1` weights, $w_0$ pehle;
- har broker ke liye uski saari rows par $y_i - \hat{y}_i$ ka **sada average**. Trust 0 wale brokers bhi shaamil: isse pata chalta hai wo rent kitna khisakate hain. Bina rows wale broker ko `0`.

Inputs mat badalna. Trust 0 se upar wali rows weights hamesha theek ek tarike se tay karti hain.
