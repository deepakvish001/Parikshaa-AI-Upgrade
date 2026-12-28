Ek school canteen ki screen har student ko ek snack dikhati hai. Purana rule use **chance se** chunta tha, aur log mein `n` rows hain: din ka period $x_i$, dikhaya gaya snack $s_i$, wo chance $p_i$ jisse purane rule ne us period mein wo snack dikhaya, aur student ke diye stars $r_i$.

Ab `M` naye menus hain. Menu $m$ ek table hai: $\pi_m(s \mid x)$ wo chance hai jisse wo period $x$ mein snack $s$ dikhata hai. Canteen jaanna chahti hai ki har menu ko average kitne stars **mile hote**, bina kisi ko try kiye. Guesses ki ek table bhi hai: $g(x, s)$ period $x$ mein snack $s$ ke stars ka kisi ka andaaza hai. Wo kharab bhi ho sakta hai.

Ek menu ke liye row $i$ ka weight hai

$$w_i = \frac{\pi_m(s_i \mid x_i)}{p_i}$$

Teen estimates nikaalo:

$$A_m = \frac{1}{n} \sum_{i=1}^{n} w_i r_i, \quad B_m = \frac{\sum_i w_i r_i}{\sum_i w_i}$$

$$C_m = \frac{1}{n} \sum_{i=1}^{n} \left( \sum_{s} \pi_m(s \mid x_i)\, g(x_i, s) + w_i \, (r_i - g(x_i, s_i)) \right)$$

$C_m$ ka andar wala sum **saare** snacks par chalta hai, dikhaye gaye hon ya nahi. Agar kisi menu ke saare weights 0 hon, to uska $B_m$ `0` hai.

**`judge_menus(period, snack, p, stars, menus, guess)` likho.** Pehle chaar length `n` ke 1-D arrays hain (`period` aur `snack` mein integers hain, **0 se gine hue**), `menus` ka shape `(M, X, S)` hai aur `guess` ka `(X, S)`. Shape `(M, 3)` ka array return karo jiske columns $A, B, C$ hain, aur sabse bade $C$ wale menu ki jagah, 0 se gin kar. $C$ ki jin values mein `1e-9` tak ka farq ho wo barabar hain, aur tab **sabse chhoti** jagah jeetti hai. Function ke aas paas ka program cases padhta hai aur print karta hai.
