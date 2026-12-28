Apne sabse neeche point ke paas loss ek katore jaisa hai, curvatures $h_1, \ldots, h_n$ ke saath, sab 0 se upar:

$$f(x) = \frac{1}{2} \sum_i h_i x_i^2$$

Ek setting mein kind, step size $\eta$ aur momentum $\beta$ hota hai, aur wo pichhle do points se $x_{k+1}$ banati hai. Kind `0` slope wahin leta hai jahan khada hai, kind `1` slope aage ke point $v_k$ par leta hai:

$$\text{kind 0:} \quad x_{k+1} = x_k + \beta (x_k - x_{k-1}) - \eta \nabla f(x_k)$$

$$\text{kind 1:} \quad v_k = x_k + \beta (x_k - x_{k-1}), \quad x_{k+1} = v_k - \eta \nabla f(v_k)$$

Rule ka **rate** $r$ wo number hai jisse lambi daud mein ek step sabse neeche point se doori ko multiply karta hai: $\|x_k\|^{1/k}$ ka limit superior, pehle do points $x_0, x_1$ (koi bhi do points) ki sabse buri choice par.

Ab is roop ka **har** rule lo, teen fixed real numbers $p, q, s$ ke saath, jo curvatures ke hisaab se chune ja sakte hain:

$$x_{k+1} = x_k + p (x_k - x_{k-1}) - q \nabla f(x_k) - s \nabla f(x_{k-1})$$

**Floor** wo sabse chhota rate hai jo is loss par inmein se kisi rule ka hai.

**`long_run(h, kind, eta, beta)` likho.** `h` length `n` ka 1-D float array hai; baaki teen length `m` ke 1-D arrays hain, har setting ki ek entry. Chaar cheezein return karo:

- `rates`, float array, har setting ka rate;
- `best`, sabse chhote rate wali setting ki jagah (0 se); jo rates sabse chhote se `0.000001` se kam door hain wo barabar maane jaate hain, aur unmein pehli jeetti hai;
- `steps`, sabse chhota whole number $k \ge 1$ jiske liye $r^k \le 0.1$ ho, jahan $r$ best setting ka rate hai, ya `-1` agar wo rate 1 ya zyada hai;
- `floor`.

Inputs ko mat badalna.
