Ek bus depot apni announcements record karta hai, aur ek chhota network har announcement ko pehle word se aakhri word tak padhta hai. Team ko ek diary chahiye: har ek word ke baad network ki memory, yaani **state**, kya thi?

Time $t$ par state us time ke word aur theek pehle wali state se banti hai:

$$h_t = \tanh(x_t W + h_{t-1} U + b), \quad t = 1, \dots, T$$

$x_t$ time $t$ ka word hai (`d` numbers), $h_t$ uske baad ki state hai (`k` numbers), $W$ aur $U$ word aur purani state ke weights hain, aur $b$ bias hai. Har time par wahi $W$, $U$ aur $b$ use hote hain. $h_0$ diya hua hai.

**`state_diary(X, h0, W, U, b)` likho.** Shapes ye hain: `X` hai `(n, T, d)`, yaani announcement, time, number; `h0` hai `(n, k)`, har announcement ki ek shuruaati state; `W` hai `(d, k)`; `U` hai `(k, k)`; `b` hai `(k,)`. $h_1$ se $h_T$ tak saari states ek `(n, T, k)` shape ke array mein return karo: pehle announcement, phir time. $h_0$ jawab mein **nahi** aata. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
