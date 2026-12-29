`B` boards ke liye, search se pehle move guess mein noise milao, aur search ke baad visit counts ko move chances mein badlo.

**`root_policy(prior, noise, legal, visits, eps, tau)` likho.** Pehle chaar ka shape `(B, A)` hai; `legal` mein 0 aur 1, `tau` `(B,)`, `eps` ek number.

**Mixed guess.**

- Illegal moves par `prior` ko 0 karo aur sum se divide karo, taaki har row ka jod 1 ho. Sum 0 ho to har legal move ko barabar hissa do. Ise $P$ kaho.
- `noise` ke saath bilkul yahi karo: ise $D$ kaho.

$$M = (1 - \varepsilon) \cdot P + \varepsilon \cdot D$$

**Chances.** Move $a$ ki $N_a$ visits aur board ke temperature $\tau$ ke saath:

$$\pi_a = \frac{N_a^{1 / \tau}}{\sum_{b} N_b^{1 / \tau}}$$

- $\tau = 0$: **sabse zyada visits** wale moves barabar baantte hain, baaki ko 0.
- 0 visits wale move ko 0. Par board ke kisi move ko visit na mili ho to $\pi$ us board ki $M$ wali row hai.

Temperature `0.0001` jitna chhota aur visits das lakh (a million) tak ho sakti hain; jawab tab bhi sahi hona chahiye.

**`M` aur $\pi$ return karo, dono `(B, A)`.** Inputs ko mat badalna.
