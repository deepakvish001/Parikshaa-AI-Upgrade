Purani sales par line fit karo, haal ke dinon ko zyada weight dekar, aur kal ka forecast karo.

**`tomorrow_sale(days, sales, half)` likho.** `days` aur `sales` 1-D float arrays hain; `days` strictly badhta hai (band din gayab hain). Khule din $i$ ka number $d_i$, sale $y_i$; $d_n$ aaj hai. Row ka weight age ke har `half` = $H$ din par **aadha** hota hai:

$$w_i = \left(\frac{1}{2}\right)^{(d_n - d_i) / H}$$

$\sum_{i} w_i (y_i - p - q d_i)^2$ minimise karne wali line $p + q d$ fit karo.

**Teen numbers return karo:**

1. din $d_n + 1$ par line ki height;
2. uska slope $q$ (plates per din);
3. aam miss $\sqrt{\sum_i w_i r_i^2 / \sum_i w_i}$, jahan $r_i = y_i - p - q d_i$.

Ek hi row ho to slope 0 lo aur line us row se guzre. Day numbers $10^8$ tak ho sakte hain. Inputs ko mat badalna.
