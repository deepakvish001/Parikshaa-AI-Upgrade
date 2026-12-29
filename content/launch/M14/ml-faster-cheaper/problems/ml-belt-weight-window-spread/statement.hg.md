Readings ki lambi list ke kisi hisse ke mean aur variance ke bahut saare queries ka jawab do.

**`window_stats(x, a, b)` likho.** `x` `n` readings ka 1-D float array hai; `a`, `b` length `q` ke 1-D integer arrays. Position `a` se `b` tak ka hissa, **dono shaamil**, $k = b - a + 1$ readings (positions `0` se):

$$\text{mean} = \frac{1}{k} \sum_{i=a}^{b} x_i \qquad \text{var} = \frac{1}{k} \sum_{i=a}^{b} (x_i - \text{mean})^2$$

Variance $k$ se divide hota hai, $k - 1$ se nahi, isliye ek akeli reading ka variance `0`.

Readings `1000000` ke aas-paas ho sakti hain jabki aapas mein farak sau se kam.

**Length `q` ke do float arrays return karo**: har hisse ka mean aur variance. Inputs ko mat badalna.

150000 readings aur 30000 hisse ho sakte hain, aur hissa lagbhag poori list ho sakta hai. Har hisse ko alag jodna NumPy se bhi bahut slow hai.
