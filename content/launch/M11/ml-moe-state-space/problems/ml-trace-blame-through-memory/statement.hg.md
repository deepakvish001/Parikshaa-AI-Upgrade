Ek tutor model `T` numbers $x_1, ..., x_T$ ek ke baad ek padhta hai. Wo memory ki `N` jagah $h$ rakhta hai, shuru mein sab zero. Jagah $j$ ki rate $a_j \le 0$ hai, aur number $t$ padhne mein uska apna samay $s_t > 0$ lagta hai. Is samay mein memory theek $h' = a_j h + b_j x_t$ par chalti hai, jisse milta hai

$$h_{t,j} = \exp(a_j s_t)\, h_{t-1,j} + b_j\, \phi(a_j, s_t)\, x_t, \quad \phi(a, s) = \frac{\exp(a s) - 1}{a}$$

$a = 0$ ke liye limit lo, $\phi(0, s) = s$. Output aur loss ye hain

$$y_t = \sum_j c_j h_{t,j}, \quad L = \frac{1}{2} \sum_t (y_t - g_t)^2$$

jahan $g_t$ chaaha hua output hai. Model ko train karne ke liye jaanna hai ki loss mein har number ki kitni galti hai.

**`trace_blame(x, g, s, a, b, c)` likho.** `x`, `g` aur `s` ki shape (T,) hai, aur `a`, `b` aur `c` ki shape (N,). Paanch cheezein return karo: loss $L$ aur uske exact partial derivatives `a`, `b`, `c` ke hisaab se (har ek shape (N,)) aur `s` ke hisaab se (shape (T,)).

Har step size $s_t$ apne aap mein alag number hai: $s_t$ ka derivative baaki step sizes ko fixed rakhta hai. Rate 0 ho to $a_j$ ka derivative bhi limit hi hai; wo aam taur par 0 **nahi** hota. Rates 0 ya 0 ke behad paas ho sakti hain, aur jawab wahan bhi exact hona chahiye.

`T` 20000 tak ho sakta hai, isliye har step size ke liye poora text dobara padhna bahut dheema hai. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
