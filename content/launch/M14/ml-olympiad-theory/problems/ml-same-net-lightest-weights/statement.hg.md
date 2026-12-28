Ek net mein `d` inputs, `h` units ki ek hidden layer aur `k` outputs hain. Unit `j` ka apna poora number `p[j]` hai (1, 2 ya 3): wo ek ReLU hai jis par ye power lagi hai.

$$z_j = \sum_i W_{ji} x_i + b_j, \quad u_j = \max(0, z_j)^{p_j}, \quad y_o = \sum_j V_{oj} u_j$$

Kisi bhi unit `j` aur kisi bhi number $s > 0$ ke liye aap `W` ki row `j` ko aur `b[j]` ko bhi $s$ se multiply kar sakte ho, agar phir `V` ke column `j` ko us ek number se multiply karo jisse har input `x` par har output `y` wahi rahe. Har unit ka $s$ alag ho sakta hai.

Net ka weight `W`, `b` aur `V` ki **saari** entries ke squares ka sum hai. Har entry theek ek unit ki hai, isliye weight `h` hisson ka sum hai.

**`lightest_units(W, b, V, p)` likho.** `W` ka shape `(h, d)` hai, `b` aur `p` ka `(h,)`, aur `V` ka `(k, h)`. Length `h` ka array return karo: har unit ke hisse ko kam se kam kis value tak laaya ja sakta hai. Agar hissa kisi value ke jitna chaho utna paas aa sakta hai par wahan pahunchta nahi, to wahi value return karo. Inputs ko mat badalna.
