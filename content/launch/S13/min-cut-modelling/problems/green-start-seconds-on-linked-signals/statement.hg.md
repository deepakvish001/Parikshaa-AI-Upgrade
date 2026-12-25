Ek sheher me `n` traffic signals hain. Har cycle me signal `i` ek baar green hota hai, `0` se `K` tak ke kisi poore second `x[i]` par. Ye seconds engineers chunte hain.

Har signal ka apna kharch hai: agar signal `i` second `x` par green hota hai, to wahan ruki cars ka kharch sheher par `cost[i][x]` rupaye hai. In numbers me koi pattern nahi: baad wala second sasta bhi ho sakta hai aur mehnga bhi.

`m` links bhi hain. Link `i j d w` kehta hai ki signal `i` se nikli cars ko signal `j` second `x[i] + d` tak green chahiye. Agar signal `j` usse baad me green hota hai, to sheher deri ke har second ke `w` rupaye deta hai. Yaani link ka kharch `w · max(0, x[j] - x[i] - d)` hai. Agar signal `j` waqt par green hai, to link ka koi kharch nahi.

Number `d` negative bhi ho sakta hai: tab signal `j` ko signal `i` se pehle green hona chahiye.

**Seconds `x[1], ..., x[n]` aise chuno ki saare signals ka kharch aur saare links ka kharch milkar sabse kam ho, aur wo jod print karo.**

Function `cheapestTiming(n, K, cost, links)` likho (Python aur C me: `cheapest_timing`) jo sabse chhota jod lautaye.
