Neeche wale form ki wo table dhundo jo `A` ke sabse paas ho.

`A[i][j]` batata hai ki carpenter $i$ job $j$ par plan se kitne minute dheema tha (minus matlab tez); `m` carpenters aur `n` jobs hain. Chahiye wali table hai

$$T_{ij} = r_i + c_j + \sum_{l=1}^{k} u_{il} \, v_{jl}$$

- $r_i$ har carpenter ka ek number aur $c_j$ har job ka ek.
- Phir $k$ **layers**: har ek carpenters par ek list $u$ guna jobs par ek list $v$.

Saare numbers koi bhi real numbers ho sakte hain. Wo **saath me** chune jaate hain taaki **leftover** sabse chhota ho:

$$S = \sqrt{\sum_{i, j} (A_{ij} - T_{ij})^2}$$

**`closest_table(A, k)` likho.** `A` `(m, n)` float array hai aur `k` 0 se $\min(m, n)$ tak poora number.

**Sabse paas wali table $T$, `(m, n)` array, aur uska leftover $S$ return karo.**

$r$, $c$, $u$, $v$ ke kai choices same $T$ dete hain, isliye sirf $T$ poochha gaya hai. Har test me theek ek sabse paas wali table hai: layers ka agla best choice saaf kharab hai. $k = 0$ par sirf $r$ aur $c$ hain.
