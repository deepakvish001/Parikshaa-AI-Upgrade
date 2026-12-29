`X` ki har row par multivariate normal density ka natural log lautao.

Patient har subah `d` readings bhejta hai; 95 ka pulse baaki readings ke hisaab se normal bhi ho sakta hai aur ajeeb bhi, isliye unhe **saath** dekhte hain. Clinic ko mean $\mu$ aur covariance $\Sigma$ (`d` × `d`) pata hai:

$$p(x) = \frac{1}{\sqrt{(2\pi)^d \, |\Sigma|}} \exp\left(-\frac{1}{2} (x - \mu)^\top \Sigma^{-1} (x - \mu)\right)$$

$|\Sigma|$ determinant hai aur $\Sigma^{-1}$ inverse. **Score** $\log p(x)$ hai; kam matlab zyada ajeeb.

**`log_scores(X, mean, cov)` likho.** `X` 2-D float array hai, `n` subah by `d` columns; `mean` `(d,)`, `cov` `(d, d)`.

**`n` scores ka 1-D array return karo.** Inputs ko mat badalna.

Bahut readings me $p(x)$ aur $|\Sigma|$ float range se bahut bahar ho sakte hain, par score aam number hai aur sahi hona chahiye. Aas paas ka program cases padhta hai aur results print karta hai.
