Ek trading team ke paas ek hi taraazu (scale) hai. `n` lots ek line me hain. Lot `i` ko scale par `d[i]` minute lagte hain, aur uska buyer use minute `c[i]` tak poora chahta hai. Scale minute `0` se shuru hota hai aur lots ko bina ruke ek ke baad ek leta hai. Lot **on time** hai agar wo minute `c[i]` par ya usse pehle poora ho.

Auctioneer **zyada se zyada ek** badlav allow karta hai: koi ek lot uthao aur line ke aage rakho. Baaki sab lots ka order wahi rehta hai.

**On-time lots ki sabse badi ginti, aur kaunsa lot move karna hai, batao.** Agar kuch na move karna hi best ke barabar hai to lot `0` print karo. Warna best ginti dene wala sabse chhota lot number print karo.

Function `jumpQueue(d, c)` likho (Python aur C me: `jump_queue`) jo ginti aur lot number lautaye.
