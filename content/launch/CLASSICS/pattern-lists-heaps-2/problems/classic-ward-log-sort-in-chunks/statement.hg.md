Ek hospital ke ward log me `n` lines hain. Har line ek number hai, ek entry ka time stamp, aur lines ulte-seedhe order me hain. Purana computer ek baar me sirf `m` lines rakh sakta hai, isliye wo log ko aise sort karta hai.

1. Wo log ko upar se `m` lines ke chunks me padhta hai (aakhri chunk chhota ho sakta hai). Har chunk ko sort karke ek **run** ke roop me save karta hai.
2. Ek **merge pass** me wo runs ko, unke order me, zyada se zyada `f` runs ke groups me baant-ta hai aur har group ko ek lambe sorted run me merge karta hai. Ek run wala group waisa hi rehta hai.
3. Wo merge passes tab tak karta hai jab tak sirf ek run na bache.

**Sabse kam kitne merge passes chahiye, aur sorted log kya hai, dono batao.** Step 1 me chunks sort karna merge pass nahi ginte.

Function `externalSort(lines, m, f)` likho (Python aur C me: `external_sort`) jo passes ki ginti aur sorted lines de.
