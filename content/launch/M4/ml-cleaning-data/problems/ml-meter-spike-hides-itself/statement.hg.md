Ek hi meter readings ko **do outlier alarms** se score karo aur batao ki har alarm kahan bajta hai.

**Alarm A** mean $\mu$ se doori ko standard deviation $\sigma$ ki units mein naapta hai ($n$ se bhaag do, yaani `ddof` 0):

$$A_i = \frac{|x_i - \mu|}{\sigma}, \qquad \sigma = \sqrt{\frac{1}{n} \sum_{j} (x_j - \mu)^2}$$

**Alarm B** median $m$ se doori ko $d$ ki units mein naapta hai; $d$ matlab $m$ se dooriyon ka median:

$$B_i = \frac{0.6745 \cdot |x_i - m|}{d}, \qquad d = \text{median}(|x_1 - m|, \dots, |x_n - m|)$$

Ginti even ho to median beech ki do values ka average hai. Alarm kisi reading par tab bajta hai jab uska score `limit` se **bada** ho.

Do khaas case:

- $\sigma$ 0 ho to alarm A kisi par nahi bajta;
- $d$ 0 ho to alarm B har us reading par bajta hai jo $m$ se **alag** hai, aur kisi par nahi.

**`two_alarms(readings, limit)` likho.** `readings` poore numbers ka 1-D array hai. `True` aur `False` ke **do arrays return karo**, dono `readings` jitne lambe: pehle alarm A, phir alarm B. `readings` ko mat badalna.
