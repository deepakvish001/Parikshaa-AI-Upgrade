Farida Bhopal ki ek housing society ke bijli meter sambhalti hai. Dheela taar kabhi kabhi ek pagal reading bhej deta hai. Wo unhi readings par **do alarm** aazmana chahti hai aur dekhna chahti hai ki kaunsa pakadta hai.

**Alarm A** mean $\mu$ se doori ko standard deviation $\sigma$ mein naapta hai ($n$ se divide karo, yaani `ddof` 0 hai):

$$A_i = \frac{|x_i - \mu|}{\sigma}, \qquad \sigma = \sqrt{\frac{1}{n} \sum_{j} (x_j - \mu)^2}$$

**Alarm B** median $m$ se doori ko $d$ mein naapta hai, jo $m$ se saari dooriyon ka median hai:

$$B_i = \frac{0.6745 \cdot |x_i - m|}{d}, \qquad d = \text{median}(|x_1 - m|, \dots, |x_n - m|)$$

Ginti even ho to median beech ki do values ka average hai. Kisi reading par alarm tab bajta hai jab uska score `limit` se **zyada** ho.

Do khaas cases:

- $\sigma$ agar 0 hai, to alarm A kisi par nahi bajta;
- $d$ agar 0 hai, to alarm B har us reading par bajta hai jo $m$ se **alag** hai, aur kisi par nahi.

**`two_alarms(readings, limit)` likho.** `readings` whole numbers ka 1-D array hai. `True` aur `False` ke do arrays return karo, dono `readings` jitne lambe: pehle alarm A, phir alarm B. `readings` ko mat badalna.
