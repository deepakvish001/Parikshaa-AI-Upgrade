**`q` random numbers `r` me se har ek ke liye draw hua player print karo.** `n` players hain, number `0` se `n - 1`; unme se `m` aaram par hain aur kabhi draw me nahi aane chahiye. `r` `0` se `k - 1` tak hota hai, jahan `k = n - m`, aur har free player theek ek `r` ke liye nikalna chahiye.

Niyam:
- Agar player `r` aaram par nahi hai, to draw me `r` aata hai.
- Agar player `r` aaram par hai, to draw me uska **stand-in** aata hai. `k` se chhote aaram wale numbers ko badhte kram me lagao. `k` ya usse bade free numbers ko bhi badhte kram me lagao. Pehle aaram wale number ko pehla free number stand-in milta hai, doosre ko doosra, aur aise hi aage. Dono lists ki lambai hamesha barabar hoti hai.

Function `pickFree(n, blocked, rs)` likho (Python aur C me: `pick_free`) jo draw hue players kram se lautaye.
