Ek library `n` purani books scan kar rahi hai, numbers `0` se `n-1` tak. Uske paas `k` scanners hain, isliye **ek saath zyada se zyada `k` books scanners mein ho sakti hain**.

**`async def scan_all(n, k, scan)` likho.** `await scan(i)` book `i` ko scan karta hai aur uska catalogue code return karta hai. Kuch books scanner jam kar deti hain: tab `scan(i)` `Jam` raise karta hai, aur us book ka code `-1` hai. `n` codes ki list return karo, books ke order mein.

Books apne numbers ke order mein scanners mein jaani chahiye. Waiting book ko scanner khaali hote **hi** andar jaana hai: baaki scanners ka wait mat karo.

Function ke aas paas ka program apni khud ki clock chalata hai, asli waiting nahi hoti. Wo print karta hai ki ek saath sabse zyada kitni books andar thi, har book kis time andar gayi, aur tumhari list.
