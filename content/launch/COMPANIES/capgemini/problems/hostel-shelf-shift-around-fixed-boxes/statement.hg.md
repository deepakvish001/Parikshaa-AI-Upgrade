Ek godown ki shelf me ek line me `n` jagah hain, number `0` se `n - 1`, aur har jagah par ek number likha dabba hai. Kuch dabbe apni jagah par **bolt** se kase hain aur kabhi nahi hilte. Baaki sab dabbe **free** hain.

Ek **shift** me har free dabba apne **right wali agli free jagah** par jaata hai. Aakhri free jagah wala dabba pehli free jagah par jaata hai. Bolted jagah ke upar se kood jaate hain.

**`k` shifts karo aur shelf ke numbers left se right print karo.**

Function `rotateFree(a, bolted, k)` likho (Python aur C me: `rotate_free`) jo array `a` ko **in place** badle. `bolted` length `n` ki string hai: character `#` matlab bolted aur `.` matlab free.
