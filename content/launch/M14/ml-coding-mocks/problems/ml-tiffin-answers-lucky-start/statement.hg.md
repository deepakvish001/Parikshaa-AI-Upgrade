Weighted k-means karo: starting centres diye random numbers se k-means++ tareeke se draw karo, phir loop chalao.

**`group_answers(x, w, u, limit)` likho.** `x` `(n, d)`: jawab; `w[i]`: row `i` dene wale ghar (0 ho sakta hai); `u` mein `k` numbers `u[0], ..., u[k-1]`, har ek 0 se 1 se kam; `k` groups banao.

**Starts draw karo.** Draw `j` mein row `i` ka chance number $a_i$:

- pehla draw: $a_i = w_i$;
- baad mein: $a_i = w_i \cdot D_i^2$, $D_i^2$ ab tak draw hue **sabse paas** wale centre se squared doori.

$A = \sum_i a_i$ ho to sabse chhota `i` lo jahan $a_0 + a_1 + \dots + a_i > u_j \cdot A$; $A = 0$ ho to row 0. Wo row centre `j` hai. Sums ko bina divide kiye compare karo, taaki exact rahein.

**Loop.** Ek round:

1. Har row sabse chhoti squared doori wala centre chunti hai; sabse chhoti se $10^{-6}$ ke andar barabar, sabse chhota centre number jeetta hai.
2. Pehla round na ho aur koi pick na badli ho to ruko (ye round gina jaata hai).
3. Har centre apni rows ke $\sum w_i x_i / \sum w_i$ par jaata hai. Kul weight 0 ho ya rows na hon to wahin.

`limit` rounds ke baad bhi ruko.

**Paanch cheezein return karo:** `k` draw hui row numbers, har row ki aakhri pick, final centres `(k, d)`, rounds ki ginti, aur **spread** $\sum_i w_i \|x_i - c_i\|^2 / \sum_i w_i$, jahan $c_i$ row `i` wale centre ki final jagah hai. Inputs ko mat badalna.
