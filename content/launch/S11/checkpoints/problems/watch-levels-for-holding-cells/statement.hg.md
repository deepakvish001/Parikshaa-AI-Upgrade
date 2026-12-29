Har order maanne wale levels ka sabse chhota total kharcha batao.

- `n` cells ko `1` se `k` tak ka level milta hai. Cell `i` ko level `t` dene ka kharcha `cost[i][t]` hai; bada level hamesha mehnga nahi.
- `m` corridors: `a b w` do cells ko jodta hai; levels me `g` ka farak ho to kharche me `w * g` judta hai.
- `r` pakke orders: `a b d` matlab **cell `a` ka level minus cell `b` ka level zyada se zyada `d`**. `d` negative bhi ho sakta hai.

Function `quietestPlan(n, k, cost, corridors, limits)` likho (Python aur C me: `quietest_plan`). **Sabse chhota total kharcha return karo, ya `-1` agar koi choice saare orders na maan sake.**
