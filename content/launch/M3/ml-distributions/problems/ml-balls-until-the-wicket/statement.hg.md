Pehle wicket tak ki balls ke liye probabilities, mean aur har target chance ke liye sabse kam balls lautao.

Har ball par wicket ka chance $p$ ($0 < p \le 1$), independent. $K$ pehle wicket wali ball ka number (pehli ball ke liye 1). Chahiye:

- $P(K = k)$
- $P(K > k)$
- $K$ ka mean (wicket wali ball shaamil)
- chance $q$ ke liye **sabse chhota** $n \ge 1$ jisme

$$P(K \le n) \ge q - 10^{-12}$$

**`wicket_waits(p, k, q)` likho.** `p` float, `k` 1 se ball numbers ka 1-D integer array, `q` 1-D float array.

**Chaar cheezein return karo: $P(K = k_i)$ ka array, $P(K > k_i)$ ka array, mean, aur har `q` ke liye sabse kam balls ka integer array.** Inputs ko mat badalna.

`p` bahut chhota ho sakta hai, to balls kai lakh ho sakti hain. `p` 1 bhi ho sakta hai: har ball par wicket.
