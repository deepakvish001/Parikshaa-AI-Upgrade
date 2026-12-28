Station ka ek stall har khule din likhta hai ki idli ki kitni plate biki. Maalkin ko **kal** ke liye ek number chahiye, aur naya din use purane din se zyada batana chahiye.

Khule din $i$ ka day number $d_i$ hai aur bikri $y_i$. Aakhri khula din $d_n$ aaj hai. Har row ka ek hissa hai jo **row ke har $H$ din aur purane hone par aadha ho jaata hai**:

$$w_i = \left(\frac{1}{2}\right)^{(d_n - d_i) / H}$$

Ab wo line $p + q d$ kheencho jiska total $\sum_{i} w_i (y_i - p - q d_i)^2$ sabse kam ho.

**`tomorrow_sale(days, sales, half)` likho.** `days` aur `sales` 1-D float arrays hain, aur `days` hamesha badhta hai; band din bas gayab hain. Teen numbers return karo:

1. din $d_n + 1$ par line ki oonchai;
2. uska slope $q$ (plates har din);
3. aam chook, $\sqrt{\sum_i w_i r_i^2 / \sum_i w_i}$, jahan $r_i = y_i - p - q d_i$.

Sirf ek row ho to slope 0 lo aur line ko usi row se guzaro. Day numbers $10^8$ tak bade ho sakte hain. Inputs ko mat badalna.
