Naapo ki trained forest har column par kitna tika hai: ek column ko rows mein mila do, baaki chhod do, aur dekho error kitni badhti hai. Forest dobara kabhi train nahi hota.

Prediction $\hat{y}_i$ trees ka mean hai, aur error

$$E(X) = \frac{1}{n} \sum_{i=1}^{n} (\hat{y}_i - y_i)^2$$

`R` repeats hain. Repeat `r` mein mile column ki row `i` wo value leti hai jo column mein row `perms[r][i]` mein thi. Har column ke liye wahi order, ek baar mein ek column. Column `j` ki worth hai

$$w_j = \frac{1}{R} \sum_{r=1}^{R} \left( E(X^{(j,r)}) - E(X) \right)$$

jahan $X^{(j,r)}$ mein sirf column `j` order `r` se mila hai. Worth 0 ya 0 se neeche bhi ho sakti hai.

**`column_worth(forest, X, y, perms)` likho.** `X` ka shape `(n, d)`, `y` ka `(n,)`, `perms` ka `(R, n)`, rows 0 se. **`d` worths** 1-D array mein **return karo**. Inputs mat badalna.

Starter mein `predict(forest, X)` taiyaar hai: har row ke liye trees ka mean deta hai. Har tree arrays `(feature, threshold, left, right, value)` ka tuple hai. Node 0 root hai, leaf mein `left = right = -1` (feature `-1`, threshold `0`), aur row left jaati hai jab `x[feature] <= threshold`.
