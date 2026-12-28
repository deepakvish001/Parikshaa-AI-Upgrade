Trees ka ek forest baarish, mitti aur beej jaise columns se khet ki yield batata hai. Farm office poochta hai: **forest har column par kitna tika hua hai?** Unka test aasaan hai. Ek column ko kheton ke beech mila do, baaki sab waise hi rehne do, aur dekho error kitna badhta hai. Forest dobara train nahi hota.

Error forest ka mean squared error hai, jiski prediction $\hat{y}_i$ uske trees ka mean hai:

$$E(X) = \frac{1}{n} \sum_{i=1}^{n} (\hat{y}_i - y_i)^2$$

Kul `R` repeats hain. Repeat `r` mein mile hue column ki row `i` wo value leti hai jo us column mein row `perms[r][i]` par thi. Har column ke liye yahi kram chalta hai, ek baar mein ek column. Column `j` ki worth hai

$$w_j = \frac{1}{R} \sum_{r=1}^{R} \left( E(X^{(j,r)}) - E(X) \right)$$

jahan $X^{(j,r)}$ wo table hai jisme sirf column `j` kram `r` se mila hai. Worth 0 ya 0 se kam bhi ho sakti hai.

**`column_worth(forest, X, y, perms)` likho.** `X` ka shape `(n, d)` hai, `y` ka `(n,)` aur `perms` ka `(R, n)`, rows 0 se gini jaati hain. `d` worths ek 1-D array mein return karo. Inputs ko mat badalna.

`predict(forest, X)` starter mein taiyaar hai: wo har row ke liye trees ka mean deta hai. Har tree arrays ka tuple hai `(feature, threshold, left, right, value)`. Node 0 root hai, leaf mein `left = right = -1` hota hai (feature `-1` aur threshold `0`), aur row left jaati hai jab `x[feature] <= threshold` ho.
