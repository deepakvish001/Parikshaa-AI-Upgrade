Cricket camp se pehle `n` players mein se har ek apna jersey number likhta hai. Har player $1, 2, \dots, d$ mein se ek number chunta hai, sab numbers ka chance barabar hai, aur koi doosron ka likha nahi dekhta. Organiser ko **match** ka darr hai: do ya zyada players ka ek hi number.

Maan lo $p$ is baat ka chance hai ki `n` players mein kam se kam ek match ho.

**`shared_jersey(n, d)` likho.** `n` aur `d` whole numbers hain. Do floats return karo:

1. chance $p$;
2. $\frac{1}{p}$, jo batata hai "kitne camps mein se ek mein match hota hai". Agar match ho hi nahi sakta ($p = 0$), to yahan `0.0` return karo.

Koi bhi do players match kar sakte hain, sirf pehla player kisi aur se nahi. `d` bahut bada ho sakta hai, tab $p$ bahut chhota hota hai; doosra number tab bhi sahi hona chahiye. `n`, `d` se bada bhi ho sakta hai.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
