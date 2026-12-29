**Do padosi readings ke beech sabse bada badlaav nikalo:** sabse bada `|a[i] - a[i - 1]|`.

Readings sensor ki positions hain, micrometres me, zero mark ke upar positive aur neeche negative. Same size ka upar aur neeche ka jump barabar hai: `500` se `-300` `800` hai, aur `-300` se `500` bhi.

Function `biggestJump(a)` likho. Ise array `a` milta hai aur ye sabse badi value return karta hai. Aas-paas ka program use print karta hai.

Kam se kam 2 readings hoti hain. Har reading 32-bit `int` me aati hai, par jump nahi bhi aa sakta: `-2000000000` se `2000000000` tak `4000000000` hai. Sab readings barabar hon to jawab 0.
