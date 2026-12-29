Predicted chances ko bins me baanto aur expected aur worst calibration gap aur overconfident bins ki ginti lautao.

Jin patton ko lagbhag 70 percent mila unme 100 me se lagbhag 70 sach me beemar hone chahiye. 0 se 1 ko `bins` barabar hisson me kaato. Hissa $k$ (0 se) me

$$\frac{k}{bins} \le p < \frac{k+1}{bins}$$

aur aakhri hisse me $p = 1$ bhi. $n_k \ge 1$ patton wale hisse me $\bar p_k$ diye chance ka mean aur $r_k$ beemar share. Khaali hisse chhodo. $n$ patton ke saath:

$$\text{expected} = \sum_k \frac{n_k}{n} \, |\bar p_k - r_k| \qquad \text{worst} = \max_k |\bar p_k - r_k|$$

**`promise_gaps(chance, sick, bins)` likho.** `chance` 1-D integer array hundredths of a percent me (`7000` yaani $p = 0.7$, `10000` yaani $p = 1$); `sick` 0 aur 1 ka 1-D array.

**Teen values return karo: expected gap, worst gap, aur zyada vaada karne wale hisson ki ginti** ($\bar p_k > r_k$; exact tie nahi).

Case me 100,000 patte aur 2,000 hisse ho sakte hain. Aas paas ka program cases padhta hai aur results print karta hai.
