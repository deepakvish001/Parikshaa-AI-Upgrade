**Array ki pehli `k` values ka order ulta karo aur poora array print karo.**

Values rack par `n` book codes hain, left se right.

Function `reverseFirstK(a, k)` likho. Ye `a` ko **in place** badalta hai: `a[0]` ko `a[k - 1]` se swap karo, phir `a[1]` ko `a[k - 2]` se, aur andar ki taraf chalo jab tak dono indexes mil na jaayein. Index `k` se aage ke boxes hilne nahi chahiye. Kuch return nahi karta. Aas-paas ka program call ke baad `a` ek line me single spaces ke saath print karta hai.

`k` 1 se `n` ke beech hai. `k` 1 ho to kuch nahi badalta. `k` `n` ho to poora array ulta. 2 kitabon ka code same ho sakta hai; har code print karo, repeat bhi.
