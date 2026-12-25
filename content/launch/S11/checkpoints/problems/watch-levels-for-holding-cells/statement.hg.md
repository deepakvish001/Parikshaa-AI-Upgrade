Ek undercover officer ab ek lock-up ki night desk sambhalta hai jisme `n` holding cells hain. Har cell ko ek **watch level** milta hai, `1` se `k` tak ka whole number. Cell `i` ko level `t` dene ka kharcha `cost[i][t]` hai. Bada level hamesha mehnga nahi hota: ye is par hai ki kaunsa guard free hai.

`m` corridors hain. Corridor `a b w` do cells ko jodta hai, aur unke qaidi aapas me baatein milate hain. Agar dono levels me `g` ka farak hai, to kharche me `w * g` judta hai.

Saath me `r` pakke orders bhi hain. Order `a b d` ka matlab: **cell `a` ka level minus cell `b` ka level zyada se zyada `d` ho**. Number `d` negative bhi ho sakta hai.

**Har order maanne wale levels ka sabse chhota total kharcha nikalo. Agar koi bhi choice saare orders nahi maan sakti, to `-1` lautao.**

Function `quietestPlan(n, k, cost, corridors, limits)` likho (Python aur C me: `quietest_plan`).
