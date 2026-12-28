Nadi par ferry chalane wali company passengers ginti hai: har din ki ek row, har ferry trip ka ek column. Jagah bachane ke liye wo table ke sirf `k` patterns rakhti hai aur zaroorat par unse table dobara banati hai.

Hona ye chahiye: har trip ka average nikle; averages se jo farq hai uski jagah wo **sabse kareeb** wali table aaye jo sirf `k` patterns se ban sakti hai (jiska rank `k` se zyada na ho aur misses ke squares ka jod sabse kam ho); aur result phir se passengers ki table ho.

Company ko asli table $X$ aur dobara bani table $R$ ke beech ka **typical miss** bhi chahiye, dono ki shape $(n, d)$ hai:

$$\text{miss} = \sqrt{\frac{1}{n \, d} \sum_{i=1}^{n} \sum_{j=1}^{d} (X_{ij} - R_{ij})^2}$$

**Starter ka program kharab hai.** Staff ne ye dekha:

- `k = 0` par wo zeros return karta hai. Use har din ke liye har trip ka average return karna chahiye.
- 3 din aur 5 trips ho to return hui table mein sirf 3 columns hote hain.
- Din trips ke barabar ya zyada ho to shape sahi hai, par saare patterns rakhne par bhi numbers wapas nahi aate.

**`rebuild(X, k)` theek karo.** `X` 2-D float array hai. Dobara bani table, shape $(n, d)$, aur typical miss return karo. `X` ko mat badalna. Har test mein jawab ek hi hai: pattern number `k` aur `k + 1` kabhi barabar mazboot nahi hote, jab tak dono khaali na hon.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
