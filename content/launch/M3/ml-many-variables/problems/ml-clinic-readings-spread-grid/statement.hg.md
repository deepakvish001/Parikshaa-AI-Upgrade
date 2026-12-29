`X` ke columns ki covariance matrix lautao.

`X` me har patient ki ek row aur har reading ka ek column (`d` columns). $x_{ka}$ patient $k$ ki reading $a$ aur $m_a$ uska mean ho to:

$$C_{ab} = \frac{1}{n - f} \sum_{k=1}^{n} (x_{ka} - m_a)(x_{kb} - m_b)$$

$f$ NumPy ka `ddof` hai: `0` ya `1`, har case batata hai.

**`spread_grid(X, ddof)` likho.** `X` 2-D float array hai.

**`d` by `d` array $C$ return karo.** $n - f$ `0` ho (ek patient aur `ddof` 1) to zeros. Input ko mat badalna.

Column ki values das lakh ke paas ho sakti hain aur bahut thoda alag; matrix phir bhi sahi rahe. Aas paas ka program cases padhta hai aur results print karta hai.
