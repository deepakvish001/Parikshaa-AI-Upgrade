Block printing ki ek machine ko $k$ designs barabar ginti mein banane chahiye. Kuch din se lagta hai ki wo bas thode hi designs dohra rahi hai. Har print $d$ dimensions mein ek point hai, aur design $j$ ka ek pata centre $c_j$ hai aur apna spread $s_j$ (standard deviation).

$n$ prints ke ek batch ko aise jaancho:

1. Har print $x_i$ us design ka hai jiska centre seedhi Euclidean distance mein sabse paas hai. Kai centres barabar paas hon to sabse chhota index lo. Is chunaav mein spread ka koi kaam nahi.
2. Print **achha** hai jab apne design $j$ ke liye $\|x_i - c_j\| \le r \cdot s_j$ ho, jahan $r$ diya hua number hai. Theek line par pada print achha hai.
3. Design **covered** hai jab uska kam se kam ek achha print ho.
4. $g_j$ design $j$ ke achhe prints ki ginti hai, $G$ saare achhe prints ki ginti aur $p_j = g_j / G$. Barabar mix se doori hai

$$\text{KL} = \sum_{j=1}^{k} p_j \log \frac{p_j}{1/k}$$

Jis design ka $p_j = 0$ hai wo 0 jodta hai. `log` natural logarithm hai. Agar koi print achha nahi hai to $\log k$ return karo, jo sabse kharab value hai.

**`variety(x, centres, spread, r)` likho.** `x` ka shape `(n, d)`, `centres` ka `(k, d)`, `spread` ka `(k,)` hai aur `r` ek float hai. $G$, covered designs ki ginti aur KL, isi kram mein return karo. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
