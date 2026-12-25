Islands ki council barf ka daam tay karti hai. `n` islands me har ek ko `1` se `K` tak ka ek **level** milta hai. Island `i` ko level `j` dene par council ke `cost[i][j]` rupaye lagte hain.

`m` conditions hain, har ek `t u v w` likhi hai:

- `t = 1`: smugglers. Agar `u` ka level `v` ke level se upar ho, to council **har level ke farak par** `w` rupaye khoti hai. Upar na ho to kuch nahi jaata.
- `t = 2`: ek vaada. `u` ka level minus `v` ka level **zyada se zyada** `w` hona **chahiye**. Yahan `w` negative bhi ho sakta hai.

**Saare vaade nibhane wale level chunno me costs aur losses ka sabse chhota total batao.** Agar koi chunaav saare vaade nahi nibha sakta, to jawab `-1` hai.

Function `leastTrouble(n, K, cost, rules)` likho (Python aur C me: `least_trouble`) jo ye value lautaye.
