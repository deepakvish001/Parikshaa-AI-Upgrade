**`q` starting degrees me se har ek ke liye sabse bada expected profit (bikri price minus saari gas) batao.**

Flask ka temperature `0` se `n` tak poora degree hai. Har minute wo 1 upar ya 1 neeche jaata hai, probability `1/2`, pehle se independent.

- Degree `i` par turant `a[i]` rupaye me bech sakte ho, aur kahani khatam. `a[i] = -1` ho to wahan koi nahi khareedta, rukna padega.
- Degree `i` par rukne ke liye pehle us minute ki gas `c[i]` rupaye do.
- Degree `0` aur `n` par turant bechna padta hai. Inka price hamesha hota hai.

Har minute se pehle temperature pata hai aur tum chunte ho: becho ya ruko. Profit negative ho sakta hai. Wo hamesha fraction hai; lowest terms me print karo.

`bestPlans(price, cost, starts)` likho (Python aur C me: `best_plans`) jo ye fractions lautaye.
