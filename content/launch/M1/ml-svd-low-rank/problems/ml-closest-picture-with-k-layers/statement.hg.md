Ek workshop mein `m` carpenters aur `n` tarah ke kaam hain. `A[i][j]` batata hai ki carpenter $i$ kaam $j$ mein plan se kitne minute slow tha (minus matlab fast). Malik poori table ko kam numbers se batana chahta hai:

$$T_{ij} = r_i + c_j + \sum_{l=1}^{k} u_{il} \, v_{jl}$$

- $r_i$ har carpenter ka ek number hai aur $c_j$ har kaam ka ek number.
- Unke baad $k$ **layers** aati hain. Layer matlab carpenters ki ek list $u$ guna kaamon ki ek list $v$: koi aadat jo kuch kaamon mein madad karti hai aur kuch mein nuksaan.

Ye saare numbers koi bhi real number ho sakte hain. Inhe **ek saath** chuna jaata hai, taaki $T$ `A` ke sabse kareeb ho, yaani **leftover** sabse chhota ho

$$S = \sqrt{\sum_{i, j} (A_{ij} - T_{ij})^2}$$

**`closest_table(A, k)` likho.** `A` ek `(m, n)` float array hai aur `k` 0 se $\min(m, n)$ tak ka whole number. Sabse kareebi table $T$, ek `(m, n)` array, aur uska leftover $S$ return karo.

$r$, $c$, $u$ aur $v$ ke kai choices ek hi $T$ dete hain, isliye sirf $T$ poocha gaya hai. Har test mein sabse kareebi table ek hi hai: layers ka agla sabse achha choice saaf taur par kharab hai. $k = 0$ par koi layer nahi, sirf $r$ aur $c$.
