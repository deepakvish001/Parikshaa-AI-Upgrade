`n` actors aur `K` call slots hain, time ke kram me `1` se `K` tak. **Har actor ka slot aise chuno ki total kharcha sabse kam ho, aur wo total lautao.**

- Har actor ko theek ek slot milta hai, aur ek slot me kitne bhi actors ho sakte hain.
- Actor `i` ko slot `t` dene ka kharcha `cost[i][t]` hai. Kisi actor ka kharcha `t` ke saath badhna ya ghatna zaruri nahi.
- Pair `(u, v, w)` jinke slots `a` aur `b` hain, unka kharcha `w · |a - b|` hai.
- Wahi do actors ek se zyada baar list ho sakte hain, aur har entry ginti hai.

Function `cheapestSchedule(cost, pairs)` likho (Python aur C me: `cheapest_schedule`).
