Us k-fold check mein **bug dhoondho** jo model ke asli error se bahut chhota error batata hai.

`X` `(n, d)`, `y` mein `n` asli values, `fold` har row ko 0 se `k - 1` tak fold number deta hai. **`cv_error(X, y, fold, k, keep, lam)` ko** har fold $g$ ke liye ek baar ye karna chahiye: fold $g$ ki rows **unseen** hain, baaki sab **known rows**. $m$ known rows ke saath:

**1.** Har column $j$ ke liye known rows ka mean $\mu_j$ aur standard deviation $\sigma_j$ ($m$ se divide) lo, aur $\bar{y}$, known values ka mean.

**2.** Sabse bade $|r_j|$ wale `keep` columns chuno, jahan $r_j$ known rows par column $j$ ka values se correlation hai. Jis column mein saari known rows mein ek hi value ho uska $r_j = 0$, aur saari known values barabar hon to har $r_j = 0$. Barabar $|r_j|$: chhota column pehle.

**3.** Har chune column ko scale karo: $z_j = (x_j - \mu_j) / \sigma_j$, aur known rows mein ek hi value ho to $z_j = 0$.

**4.** $Z$ scaled known rows aur $\lambda$ = `lam` ke saath ridge fit karo:

$$w = (Z^\top Z + \lambda I)^{-1} Z^\top (y - \bar{y})$$

**5.** Har unseen row ka guess $\hat{y} = z \cdot w + \bar{y}$, jahan $z$ unhi $\mu_j$, $\sigma_j$ se bane.

Har row theek ek baar unseen hoti hai. Saari $n$ rows par $(\hat{y}_i - y_i)^2$ ka mean return karo. Inputs ko mat badalna.

**Log kya dekhte hain.** Report hua error bahut chhota hai, lekin naye data par model average se mushkil se behtar. `X` mein poore random numbers bhar do tab bhi error chhota aata hai, aur zyada random columns se aur achha dikhta hai.

**Dhoondho kya galat hai aur `cv_error` theek karo.**
