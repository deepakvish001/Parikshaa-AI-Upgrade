Kaunse tags bhejein ki expected F-score sabse zyada ho.

**`choose_tags(p, beta)` likho.** `p` length `n` ka 1-D float array: tag `i` chance `p[i]` se **sahi** hai, independently. Tum koi set $S$ bhejte ho, size 0 se `n` tak, ye jaane bina ki kaun sahi hai.

$T$ bheje hue sahi tags, $Y$ saare sahi tags (bheje ya nahi) aur $|S|$ bheje hue ho to:

$$F = \frac{(1 + \beta^2) \, T}{\beta^2 \, Y + |S|}$$

aur jab kuch nahi bheja aur kuch sahi nahi to $F = 1$. $\beta > 0$; $\beta = 1$ par ye F1 hai.

**Saare sets par $\mathbb{E}[F]$ ki sabse badi value, aur length `n` ka int64 array return karo** jisme aise set ke har tag par 1, warna 0. Koi bhi best set chalega. Expectation saare `n` tags par hai aur exact honi chahiye, simulate nahi. `p` ko mat badalna.
