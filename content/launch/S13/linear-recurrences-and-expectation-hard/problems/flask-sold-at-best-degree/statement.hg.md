Meera ke paas ek purane heater par liquid ka flask hai. Uska temperature `0` se `n` tak ek poora degree hai. Ek minute me wo 1 upar ya 1 neeche jaata hai, dono ki probability `1/2`, pehle jo bhi hua ho.

- Degree `i` par wo flask ko turant `a[i]` rupaye me bech sakti hai. Tab kahani khatam. Agar `a[i] = -1` hai, to is degree par koi nahi khareedta, aur use rukna padta hai.
- Agar wo degree `i` par rukti hai, to pehle is minute ki gas ke `c[i]` rupaye deti hai.
- Degree `0` aur degree `n` par use turant bechna padta hai. In do degrees ka price hamesha hota hai.

Har minute se pehle use temperature pata hota hai aur wo khul kar chun sakti hai: abhi becho ya ruko. **`q` starting degrees me se har ek ke liye wo sabse bada expected profit (price minus saari di hui gas) batao jo koi plan de sakta hai.** Profit negative bhi ho sakta hai. Wo hamesha ek fraction hai; use lowest terms me print karo.

Function `bestPlans(price, cost, starts)` likho (Python aur C me: `best_plans`) jo ye fractions lautaye.
