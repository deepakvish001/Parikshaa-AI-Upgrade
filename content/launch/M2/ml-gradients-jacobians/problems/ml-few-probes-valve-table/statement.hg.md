`probe` ko zyada se zyada `limit` baar call karke sparse Jacobian ki non-zero entries nikaalo.

$J$ me `m` gauges aur `n` valves hain: $J_{rc}$ batata hai ki valve $c$ thoda kholne par gauge $r$ kitni tezi se hilta hai. Zyadatar entries 0 hain. Map `p` jagah deta hai jo non-zero ho sakti hain; baaki pakka 0.

**Trial** `n` numbers ka vector $v$ hai, khule valve ke liye 1 aur band ke liye 0, aur padhta hai

$$\text{probe}(v) = J v$$

yaani gauge $r$ khule valves $c$ par $J_{rc}$ ka jod dikhata hai. Sirf `limit` trials allowed hain.

**`read_slopes(m, n, rows, cols, limit, probe)` likho.** `rows` aur `cols` lambai $p$ ke integer arrays hain: entry $i$ row `rows[i]`, column `cols[i]` par, 0 se. Koi jagah do baar nahi; order koi bhi. `probe(v)` shape `(n,)` ka NumPy array leta hai aur `(m,)` wala lautata hai.

**$p$ values ka array list ke order me return karo.** Listed value 0 bhi nikal sakti hai.

`limit` sahi rakha gaya hai: valves 0 se $n - 1$ tak ek baar ghumne wala seedha plan, jo pichhla faisla kabhi nahi badalta, hamesha chal jaata hai. Sabse kam trials zaroori nahi. Ek bhi zyada trial par `Too many trials`; 0 aur 1 ke alawa kuch wale vector par `Bad trial`.
