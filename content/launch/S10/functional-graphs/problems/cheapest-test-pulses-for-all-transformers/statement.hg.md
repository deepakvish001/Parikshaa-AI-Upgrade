Bijli board ke paas `n` transformer hain, number `1` se `n`. Transformer `i` se theek ek signal line bahar jaati hai, transformer `to[i]` tak (ye khud `i` bhi ho sakta hai).

Network test karne ke liye engineer kisi bhi transformer par ek **test pulse** shuru kar sakta hai. Transformer `i` par pulse shuru karne ka kharcha `cost[i]` rupaye hai. Pulse `i` ko test karta hai, phir `to[i]`, phir `to[to[i]]`, aur hamesha chalta rehta hai. Tum jitne chaaho utne pulse shuru kar sakte ho.

**Start points aise chuno ki har transformer test ho jaaye aur total kharcha sabse kam ho. Batao ki kitne pulse shuru kiye aur total kharcha kya hai.**

Function `cheapestPulses(n, to, cost)` likho (Python aur C me: `cheapest_pulses`) jo ye do numbers lautaye.
