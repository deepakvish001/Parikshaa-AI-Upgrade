Ek baar me sirf `m` numbers ki memory se `n` numbers sort karo, aur merge passes gino. Log aise sort hota hai:

1. Upar se `m` lines ke chunks me padho (aakhri chunk chhota ho sakta hai). Har chunk sort karke ek **run** ke roop me save karo.
2. Ek **merge pass** me runs ko, unke order me, zyada se zyada `f` runs ke groups me baanto aur har group ko ek lambe sorted run me merge karo. Ek run wala group waisa hi rehta hai.
3. Merge passes tab tak karo jab tak sirf ek run na bache.

**Sabse kam kitne merge passes chahiye, aur sorted log kya hai, dono batao.** Step 1 me chunks sort karna merge pass nahi ginte.

Function `externalSort(lines, m, f)` likho (Python aur C me: `external_sort`) jo passes ki ginti aur sorted lines de.
