`n` machines ke `k`-ve thappe ka time aur machine nikaalo.

Machine `i` (`1` se `n` tak numbered) pehla thappa second `a` par lagati hai. Agle thappe se pehle wait `d` seconds hai, aur **har wait ke baad agla wait `g` seconds lamba** ho jaata hai. To wo `a`, `a + d`, `a + d + (d + g)`, `a + d + (d + g) + (d + 2g)`, aur aise hi thappe lagati hai.

Saare thappe time ke order me list hote hain; ek hi second ke thappe machine number se, chhota pehle.

**Is list ke `k`-ve thappe ka second aur machine lautao.**

Function `kthStamp(k, machines)` likho (Python aur C me: `kth_stamp`).
