Fraud scores ka AUC aur saare thresholds par caught aur false share ka sabse bada gap lautao.

**AUC:** ek fraud aur ek sahi transfer ka jode me fraud ka score zyada ho to 1, barabar ho to 0.5, kam ho to 0. $P$ frauds aur $N$ sahi ho to:

$$\text{AUC} = \frac{\text{points earned by all } P \cdot N \text{ pairs}}{P \cdot N}$$

**Best gap:** line $x$ par transfer tab rukta hai jab score **kam se kam** $x$ ho. Caught share ruke frauds bata $P$, false share ruke sahi bata $N$:

$$\text{gap}(x) = \text{caught share} - \text{false share}$$

Har score se upar ki line ka gap 0, to best gap kabhi negative nahi.

**`rank_quality(scores, fraud)` likho.** `scores` 1-D float array, `fraud` 0 aur 1 ka 1-D array.

**AUC aur best gap return karo.** Saare transfers ek hi tarah ke hon to `0.5` aur `0.0`.

Bahut scores theek barabar hain. 60,000 transfers par har pair nahi dekh sakte. Aas paas ka program cases padhta hai aur results print karta hai.
