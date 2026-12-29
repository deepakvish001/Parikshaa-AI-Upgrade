**Har island ka level aise chuno ki har vaada nibhe aur costs aur losses ka total sabse chhota ho. Wo total lautao, ya `-1` agar koi chunaav saare vaade nahi nibha sakta.**

- `n` islands hain. Har ek ko `1` se `K` tak ka ek **level** milta hai.
- Island `i` ko level `j` dene ke `cost[i][j]` rupaye lagte hain.
- `m` conditions hain, har ek `t u v w` likhi hai:
  - `t = 1`: agar `u` ka level `v` ke level se upar ho, to **har level ke farak par** `w` rupaye jaate hain. Upar na ho to kuch nahi jaata.
  - `t = 2`: ek vaada. `u` ka level minus `v` ka level **zyada se zyada** `w` hona **chahiye**. Yahan `w` negative bhi ho sakta hai.

Function `leastTrouble(n, K, cost, rules)` likho (Python aur C me: `least_trouble`) jo ye value lautaye.
