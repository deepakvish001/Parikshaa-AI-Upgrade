**Green seconds `x[1], ..., x[n]`, har ek `0` se `K` tak, aise chuno ki saare signal kharch aur link kharch ka sum sabse kam ho, aur wo print karo.**

Signal `i` second `x` par green ho to kharch `cost[i][x]`. In numbers me koi pattern nahi: baad wala second sasta ya mehnga ho sakta hai.

`m` links hain. Link `i j d w` chahta hai ki signal `j` second `x[i] + d` tak green ho. Deri ke har second ke `w` rupaye, yaani `w · max(0, x[j] - x[i] - d)`. Waqt par ho to kuch nahi.

`d` negative ho sakta hai: tab `j` ko `i` se pehle green hona chahiye.

`cheapestTiming(n, K, cost, links)` likho (Python aur C me: `cheapest_timing`) jo sabse chhota sum lautaye.
