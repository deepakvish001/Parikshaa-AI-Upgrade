Ek drama troupe me `n` actors hain aur din me `K` call slots, time ke kram me `1` se `K` tak. Har actor ko theek ek slot milta hai, aur ek slot me kitne bhi actors ho sakte hain. Actor `i` ko slot `t` dene ka kharcha `cost[i][t]` hai, jaise chhuti hui tuition class. Kisi actor ka kharcha `t` ke saath badhna ya ghatna zaruri nahi.

Kuch actors ke scenes saath hain. Pair `(u, v, w)` jinke slots `a` aur `b` hain, unka kharcha `w · |a - b|` hai, kyunki pehle aane wala khaali baitha rehta hai. Wahi do actors ek se zyada baar list ho sakte hain, aur har entry ginti hai.

**Har actor ka slot aise chuno ki total kharcha sabse kam ho, aur wo total lautao.**

Function `cheapestSchedule(cost, pairs)` likho (Python aur C me: `cheapest_schedule`).
