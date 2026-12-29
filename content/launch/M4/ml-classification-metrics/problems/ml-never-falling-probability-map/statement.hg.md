Points se fraud chance ka aisa non-decreasing map fit karo jo weighted Brier score sabse kam kare, aur use lagao. (600 jaise raw points koi chance nahi.)

Purane transfer $i$ me points $x_i$, weight $w_i$ (kitne barabar transfers ki jagah) aur $y_i$ (1 fraud, 0 sahi) hai. $g(x)$ barabar points ko same chance de aur points badhne par **kabhi na gire**. Ise minimise karne ke liye chuno (theek ek):

$$B = \frac{\sum_i w_i \, (g(x_i) - y_i)^2}{\sum_i w_i}$$

Points $q$ wale naye transfer ko **data me $q$ tak ki sabse badi points value** ka chance milta hai; sabse neeche ho to sabse chhoti wali ka.

**`never_falling_map(points, fraud, weight, queries)` likho.** Chaaron 1-D integer arrays hain, rows kisi order me.

**Teen cheezein return karo: sabse chhota $B$, table me alag alag chances ki ginti, aur `queries` ke chances, order me.** Inputs ko mat badalna.

Case me 40,000 transfers aur lagbhag utne hi alag points ho sakte hain. Aas paas ka program cases padhta hai aur results print karta hai.
