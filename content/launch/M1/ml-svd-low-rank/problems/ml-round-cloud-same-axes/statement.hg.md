`X` par symmetric whitening matrix fit karo aur nayi rows `Z` par lagao.

`X` me `n` customers me se har ek ke `d` measurements hain. $\mu$ `X` ki mean row ho to:

$$C = \frac{1}{n} \sum_{i=1}^{n} (x_i - \mu)(x_i - \mu)^\top, \qquad M = C + \text{eps} \cdot I$$

`eps` tab cheezein stable rakhta hai jab koi measurement kabhi nahi badalta. Row $x$ ko $(x - \mu) W$ se even karte hain, jahan `(d, d)` table $W$ ko $W^\top M W = I$ poora karna hai.

Aise kai $W$ hain. Wo lo jo data ko sabse kam hilaye. Sirf usi me dono baatein hain:

- $W$ symmetric hai;
- har non-zero $v$ ke liye $v^\top W v > 0$.

**`even_out(X, Z, eps)` likho.** `X` `(n, d)` float array hai aur `Z` naye customers ka `(q, d)` float array. $\mu$ aur $W$ sirf `X` se nikaalo.

**`Z` ki even ki hui rows ka `(q, d)` array return karo.** Har ready `np.linalg` call allowed hai.
