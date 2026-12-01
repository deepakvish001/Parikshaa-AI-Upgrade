School ke Diwali mele me `n` khaane ke stalls hain. Stall `i` ek plate `a[i]` rupaye me bechta hai.

Mela committee daamon par ek report chahti hai. Stalls ke har **non-empty group** (stalls ka koi bhi subset) ke liye wo group ka **spread** likhti hai: uski sabse mehngi plate ka daam minus sabse sasti plate ka daam. Ek stall wale group ka spread 0 hai. Do groups alag hain agar unme alag stalls hon, chahe daam same hon.

`2^n - 1` groups hain, isliye committee sirf ek number chahti hai. **Saare non-empty groups ke spreads ka sum `10^9 + 7` modulo print karo.**

Ek function `spreadSum(a)` likho (Python aur C me: `spread_sum`). `n = 10^5` ke liye groups ki list banana namumkin hai, isliye gino: daam sort karne ke baad un pick/not-pick choices ke baare me socho jo kisi daam ko group ka **maximum** banati hain, aur un choices ke baare me jo use **minimum** banati hain.

Jawab `0` se `10^9 + 6` tak ka number print hona chahiye. Two ki powers ko bhi `10^9 + 7` modulo rakho, aur aisi do values ka farak negative ho sakta hai: print karne se pehle use theek karo.
