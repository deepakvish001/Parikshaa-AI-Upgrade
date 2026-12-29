`n` rides hain; ride `i` driver `d` ne time `[s, e)` me chalayi. **Ek hi driver ki rides overlap ho sakti hain.** Kisi pal driver **busy** hai agar uski kam se kam ek ride us pal ko cover kare. Kisi pal shehar **crowded** hai agar **kam se kam `k` alag drivers** busy hain.

**Crowded minutes ki total ginti, aur sabse lambe bina toote crowded stretch ki lambai batao.** Jis minute par kuch rides khatam aur kuch shuru hoti hain, wahan stretch nahi tootta agar shehar theek pehle aur theek baad dono me crowded hai.

Function `busyMinutes(n, k, driver, start, end)` likho (Python aur C me: `busy_minutes`) jo dono numbers lautaye.
