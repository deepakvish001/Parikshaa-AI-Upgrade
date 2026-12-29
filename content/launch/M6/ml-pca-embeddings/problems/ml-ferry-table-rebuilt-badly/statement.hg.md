Aisi compression theek karo jo table (har din ki row, har sailing ka column) ko sirf `k` patterns se dobara banati hai.

Ise ye karna chahiye: har column ka average lo; averages se farkon ko zyada se zyada rank `k` wali **sabse paas** table se badlo (squared misses ka sabse chhota jod); aur averages wapas jodo. Saath mein asli $X$ aur bani $R$ (dono $(n, d)$) ke beech **typical miss** bhi:

$$\text{miss} = \sqrt{\frac{1}{n \, d} \sum_{i=1}^{n} \sum_{j=1}^{d} (X_{ij} - R_{ij})^2}$$

Starter kharab hai:

- `k = 0` par zeros deta hai. Har din har column ka average dena chahiye.
- 3 din aur 5 sailings par table mein sirf 3 columns.
- Din sailings se kam na hon to shape sahi, par saare patterns rakhne par bhi numbers wapas nahi aate.

**`rebuild(X, k)` theek karo.** `X` 2-D float array hai. **Bani table**, shape $(n, d)$, **aur typical miss return karo**. `X` mat badalna. Har test mein jawab unique hai: patterns `k` aur `k + 1` kabhi barabar taakatwar nahi, jab tak dono khaali na hon.
