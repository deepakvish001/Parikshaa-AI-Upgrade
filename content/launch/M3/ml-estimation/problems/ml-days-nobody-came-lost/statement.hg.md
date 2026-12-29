Jab zero patient wale din kabhi likhe hi nahi gaye tab Poisson rate estimate karo.

Register me har us din ki ek line hai jis din kam se kam ek patient aaya. Saare dino me $K$ rate $\lambda > 0$ wala Poisson hai:

$$P(K = k) = \frac{\lambda^k e^{-\lambda}}{k!}, \qquad k = 0, 1, 2, \dots$$

Din independent hain, to har line $K \ge 1$ diya ho tab ka $K$ ka draw hai. $L(\lambda)$ us shart par poore register ki probability ka natural log hai.

**`rate_from_open_days(counts)` likho.** `counts` `n` numbers ka 1-D integer array hai, sab kam se kam 1.

**Teen numbers return karo:**

1. $\hat{\lambda}$, sabse bade $L$ wala rate;
2. uska standard error $1 / \sqrt{-L''(\hat{\lambda})}$;
3. us rate par din khaali hone ki probability.

Har count 1 ho to $\lambda \to 0$ par $L$ badhta hi rehta hai: 0, 0 aur 1 return karo. Inputs ko mat badalna.
