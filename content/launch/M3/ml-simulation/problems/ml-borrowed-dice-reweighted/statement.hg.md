Loaded dice se khele games ko reweight karke fair dice ke averages nikaalo, aur effective number of games batao.

Game $i$ ke liye $g_i$ fair dice se uske rolls ka log chance aur $r_i$ loaded dice se. Weight:

$$w_i = \frac{\exp(g_i)}{\exp(r_i)}$$

Value $v_{ji}$ wali quantity $j$ ke liye:

$$m_j = \frac{\sum_i w_i v_{ji}}{\sum_i w_i}$$

$$E = \frac{\left(\sum_i w_i\right)^2}{\sum_i w_i^2}$$

(barabar weights par $E = n$, ek game ke paas sab ho to 1).

**`fair_means(values, log_fair, log_borrowed)` likho.** `values` ki shape `(k, n)`; logs lambai $n$ ke 1-D arrays.

**$k$ means ka array aur number $E$ return karo.** Inputs ko mat badalna.

- Logs 0 se 5000 tak door ho sakte hain, to weights float me overflow ho sakte hain; jawab phir bhi sahi chahiye.
- `log_fair` me `-inf` ho sakta hai (weight 0); kam se kam ek entry finite. `log_borrowed` hamesha finite.

Aas paas ka program cases padhta hai aur results print karta hai.
