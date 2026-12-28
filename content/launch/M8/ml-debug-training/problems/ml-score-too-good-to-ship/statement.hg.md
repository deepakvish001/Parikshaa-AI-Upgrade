Ek lab andaaza lagati hai ki hostel mahine mein kitni bijli use karega. Hostel kam hain aur naape hue columns bahut, isliye lab kuch bhi ship karne se pehle apni recipe ko folds se jaanchti hai. Ye jaanch ek junior engineer ne likhi hai, aur tum uska review kar rahe ho.

`X` ka shape `(n, d)` hai aur `y` mein `n` asli maatraayein hain. `fold` har row ko 0 se `k - 1` tak ka ek fold number deta hai. **`cv_error(X, y, fold, k, keep, lam)` ko** har fold $g$ ke liye ek baar ye khel **khelna chahiye**: fold $g$ ki rows aise hostel hain jinhe abhi kisi ne nahi dekha, aur baaki saari rows **known rows** hain. $m$ known rows ke saath recipe ye hai:

**1.** Har column $j$ ke liye known rows ka mean $\mu_j$ aur standard deviation $\sigma_j$ lo ($m$ se divide karke), aur $\bar{y}$, yaani known maatraaon ka mean.

**2.** Sabse bade $|r_j|$ wale `keep` columns chuno. Yahan $r_j$ known rows par column $j$ aur maatraaon ka correlation hai. Jis column mein saari known rows par ek hi value ho, uska $r_j = 0$ hai, aur agar saari known maatraayein barabar hon to har $r_j = 0$ hai. $|r_j|$ barabar ho to chhota column number pehle.

**3.** Har chune hue column ko scale karo: $z_j = (x_j - \mu_j) / \sigma_j$, aur agar column mein known rows par ek hi value ho to $z_j = 0$.

**4.** $Z$ scaled known rows hain aur $\lambda$ = `lam`; ridge weights fit karo

$$w = (Z^\top Z + \lambda I)^{-1} Z^\top (y - \bar{y})$$

**5.** Har unseen row ka guess $\hat{y} = z \cdot w + \bar{y}$ hai, jahan $z$ uske chune hue columns se unhi $\mu_j$ aur $\sigma_j$ ke saath banta hai.

Ant mein har row theek ek baar unseen rahi. Function saari $n$ rows par $(\hat{y}_i - y_i)^2$ ka mean return karta hai. Wo apne inputs nahi badalta.

**Logon ko kya dikhta hai.** Lab ne bahut chhota error bataya aur model ship kar diya. Naye hostels par wo average bolne se mushkil se behtar tha. Phir kisi ne `X` mein poore random numbers bhar diye jinka `y` se koi lena dena nahi, aur bataya gaya error phir bhi chhota tha. Jitne zyada random columns, utna hi achha dikha.

Program chalta hai. **Galti dhoondo aur `cv_error` ko theek karo.**
