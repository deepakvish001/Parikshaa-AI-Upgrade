Ek state space model ka loss nikaalo jo `T` numbers padhta hai, aur uske exact gradients, step sizes ke liye bhi.

Wo $x_1, ..., x_T$ padhta hai aur `N` memory jagahen $h$ rakhta hai, shuru me zeros. Jagah $j$ ki rate $a_j \le 0$ hai, aur number $t$ padhne me apna time $s_t > 0$ lagta hai. Us time me memory exact $h' = a_j h + b_j x_t$ follow karti hai, jisse

$$h_{t,j} = \exp(a_j s_t)\, h_{t-1,j} + b_j\, \phi(a_j, s_t)\, x_t, \quad \phi(a, s) = \frac{\exp(a s) - 1}{a}$$

$a = 0$ ke liye limit lo, $\phi(0, s) = s$. Output aur loss hain

$$y_t = \sum_j c_j h_{t,j}, \quad L = \frac{1}{2} \sum_t (y_t - g_t)^2$$

jahan $g_t$ chahiye wala output hai.

**`trace_blame(x, g, s, a, b, c)` likho.** `x`, `g` aur `s` ki shape (T,) hai, aur `a`, `b`, `c` ki (N,). **Paanch cheezein return karo:** loss $L$ aur `a`, `b`, `c` (har ek shape (N,)) aur `s` (shape (T,)) ke saapeksh uske exact partial derivatives.

Har step size $s_t$ alag number hai: $s_t$ wala derivative baaki step sizes fixed rakhta hai. Rate 0 ho to $a_j$ wala derivative bhi limit hai; wo aam taur par 0 **nahi** hota. Rates 0 ya 0 ke bilkul paas ho sakte hain, aur wahan bhi answer exact hona chahiye.

`T` 20000 tak ho sakta hai, isliye har step size ke liye poora text dobara padhna bahut slow hai. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
