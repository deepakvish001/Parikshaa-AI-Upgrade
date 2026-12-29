`n` stall prices `a[i]` hain. Group (stalls ka koi bhi non-empty subset) ka **spread** sabse mehnga minus sabse sasta daam hai; ek stall ka spread 0. Alag stalls wale groups alag hain, daam same hon tab bhi.

**Saare `2^n - 1` groups ke spreads ka sum, modulo `10^9 + 7`, print karo.**

`spreadSum(a)` likho (Python aur C me: `spread_sum`). `n = 10^5` par groups ki list banana namumkin hai: sort ke baad socho kaunse pick/not-pick choices kisi daam ko group ka **maximum** banate hain, aur kaunse **minimum**.

`0` se `10^9 + 6` ke beech ka number print karo. Powers of two bhi modulo `10^9 + 7` rakho, aur negative difference ko print se pehle theek karo.
