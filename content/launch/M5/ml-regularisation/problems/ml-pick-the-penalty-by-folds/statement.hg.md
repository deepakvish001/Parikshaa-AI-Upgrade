`K`-fold cross-validation aur one-standard-error rule se ridge penalty chuno.

Har row `K` **folds** mein se ek mein hai. Penalty $\lambda$ aur fold $k$ ke liye fold $k$ ke **bahar** ki saari rows se seekho: base $b$ aur weights $w$ jo ye sabse chhota karein (base par penalty nahi):

$$\sum_{i \text{ not in } k} (y_i - b - x_i \cdot w)^2 + \lambda \|w\|^2$$

$x_i$ row $i$ hai, $y_i$ uska target, aur $\|w\|^2$ squared weights ka jod. $E_k$ is model ki fold $k$ **ki** rows par mean squared miss hai. $M(\lambda)$ un `K` numbers ka sada mean hai, aur **standard error**

$$S(\lambda) = \frac{1}{\sqrt{K}} \sqrt{\frac{1}{K - 1} \sum_{k=1}^{K} (E_k - M(\lambda))^2}$$

1. **Best** penalty ka mean sabse chhota hai. Jinka mean sabse chhote se zyada se zyada `0.000001` upar ho unme **sabse badi** penalty lo.
2. **Chosen** penalty wo sabse badi hai jiske liye $M(\lambda) \le M(\text{best}) + S(\text{best}) + 0.000001$.

**`pick_penalty(X, y, fold, lams)` likho.** `X` ka shape `(n, d)`, `y` ka `(n,)`, `fold` mein har row ka fold number 1 se `K`, `lams` mein `L` alag penalties **kisi bhi** kram mein. **`(L,)` shape ka array** jisme `lams` ke kram mein means hon, **phir best penalty, uska standard error, aur chosen penalty return karo**. Inputs mat badalna.
