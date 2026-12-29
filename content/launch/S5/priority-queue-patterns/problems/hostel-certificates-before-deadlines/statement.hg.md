`n` courses hain. Course `i` ko `d[i]` poore din chahiye aur wo din `e[i]` ya usse pehle **khatam** hona chahiye. Din 1 se ek time par ek course padhte ho, beech me nahi chhodte: `T` din ke baad `d` din ka course din `T + 1` se `T + d` leta hai. Order kuch bhi, courses skip kar sakte ho, aur har ek ek hi baar ginta hai.

**Har summer ke liye zyada se zyada kitne courses khatam kar sakte ho, aur utne wale plans me sabse kam kul padhai ke din print karo** (koi na ho sake to `0 0`).

Theek din `e[i]` par khatam karna time par hai; `d[i] > e[i]` wala course kabhi khatam nahi ho sakta.

`t` summers hain. `bestPlan(d, e)` function likho (Python aur C me: `best_plan`) jo ek summer ke dono numbers lautaaye. `10^5` tak courses me har set try karna, ya har ginti par table, bahut slow hai.
