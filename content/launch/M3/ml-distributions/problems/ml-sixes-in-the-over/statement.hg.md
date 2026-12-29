`n` balls me theek aur kam se kam `k[i]` sixes ke chances lautao.

Har ball six hone ka chance $p$, independent. ($n!$ yaani $1 \cdot 2 \cdot 3 \cdots n$.) $K$ sixes ki ginti:

$$P(K = j) = \frac{n!}{j! \, (n - j)!} \cdot p^j \cdot (1 - p)^{n - j}$$

($0! = 1$; $0^0$ 1 maana jaata hai, to $p = 0$ par pakka 0 sixes aur $p = 1$ par pakka $n$).

**`six_chances(n, p, k)` likho.** `n` integer, `p` 0 se 1 tak float (dono mumkin), `k` counts ka 1-D integer array.

**`k` jitne lambe do float arrays return karo:**

- $P(K = k_i)$;
- $P(K \ge k_i)$, `k[i]` gina hua.

`n` se badi ginti ke dono chances 0. `n` hazaaron me ho sakta hai aur jawab phir bhi sahi hone chahiye. `k` ko mat badalna.
