**`async def scan_all(n, k, scan)` likho** jo `0` se `n-1` tak ki books scan kare, **ek saath zyada se zyada `k`**. `await scan(i)` book `i` ka catalogue code deta hai. Kuch books jam karti hain: tab `scan(i)` `Jam` raise karta hai aur us book ka code `-1` hai. `n` codes ki list, books ke order mein, return karo.

Books apne numbers ke order mein scanners mein jaani chahiye. Waiting book ko scanner khaali hote **hi** andar jaana hai: baaki scanners ka wait mat karo.

Function ke aas paas ka program apni khud ki clock chalata hai, asli waiting nahi hoti. Wo print karta hai ki ek saath sabse zyada kitni books andar thi, har book kis time andar gayi, aur tumhari list.
