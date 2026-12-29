`n` halls aur `m` **one-way** corridors hain; corridor `i` hall `from[i]` se hall `to[i]` tak jaata hai, aur hall `v` wale coin ki value `value[v]` hai. Corridor **rising** tab hai jab jis hall **me wo le jaata hai** uska coin us hall ke coin se strictly mehenga ho **jahan se wo shuru hota hai**.

Coins `q` baar badle jaate hain: change `j` hall `x[j]` me value `w[j]` ka coin rakhta hai, aur wo baad ke saare changes me wahin rehta hai. **Har change ke baad rising corridors ki ginti batao.**

Ek hi do halls ke beech kai corridors ho sakte hain, ek hi disha me ya ulti me, aur har ek alag gina jaata hai.

Function `risingCounts(value, from, to, x, w)` likho (Python aur C me: `rising_counts`; Python me do lists ke naam `start` aur `end` hain) jo `q` numbers lautaye.
