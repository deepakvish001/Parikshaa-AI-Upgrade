Ek ride app `n` rides ka log rakhta hai. Ride `i` driver `d` ne chalayi, aur driver ke paas passenger minute `s` se minute `e` tak tha, yaani time `[s, e)` me. Driver ek car me kai passenger baant sakta hai, isliye **ek hi driver ki rides overlap ho sakti hain**. Kisi pal driver **busy** hai agar uski kam se kam ek ride us pal ko cover karti hai.

Kisi pal shehar **crowded** hai agar **kam se kam `k` alag drivers** busy hain.

**Crowded minutes ki total ginti, aur sabse lambe bina toote crowded stretch ki lambai batao.** Jis minute par kuch rides khatam hoti hain aur kuch shuru, wahan stretch tootta nahi agar shehar theek pehle aur theek baad dono me crowded hai.

Function `busyMinutes(n, k, driver, start, end)` likho (Python aur C me: `busy_minutes`) jo dono numbers lautaye.
