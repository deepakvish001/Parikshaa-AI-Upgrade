Bina tag wala paudha kis tray ka hai, ye us jaise `k` known paudhon ke vote se nikaalo.

Har paudha millimetre mein `d` measurements ki row hai: height (`d = 1`), ya height aur patti ki chaudai (`d = 2`). Known row $x$ aur khoye paudhe $q$ ke liye:

$$\text{dist}(x, q) = \sqrt{\sum_{j=1}^{d} (x_j - q_j)^2}$$

1. Sabse chhoti doori wale `k` known paudhe lo. Do barabar door hon to **chhota row index** pehle.
2. Har ek apni tray ko ek vote deta hai.
3. Sabse zyada votes wali tray jeetti hai. Votes barabar hon to **sabse chhota tray number**.

**`tray_for(X, tray, q, k)` likho.** `X` `(n, d)` shape ka integer array hai, `tray` `n` lambai ka, aur `q` `d` lambai ka integer array. **Jeetne wali tray aur uske votes return karo.** Inputs mat badalna.
