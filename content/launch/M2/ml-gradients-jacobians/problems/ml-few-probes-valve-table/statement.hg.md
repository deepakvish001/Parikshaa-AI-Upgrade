Ek pahadi kasbe ke paani ke network mein $n$ valves aur $m$ gauges hain. Hume **Jacobian** $J$ ka table chahiye: entry $J_{rc}$ batati hai ki valve $c$ thoda sa kholne par gauge $r$ kitni tezi se hilta hai.

Zyada tar entries 0 hain, kyunki gauge ko sirf paas ke valves ka asar milta hai. Pipes ke nakshe se engineers ko wo $p$ jagah pata hain jahan entry 0 se alag ho sakti hai. Baaki saari jagah pakka 0 hai.

Ek **trial** kuch valves ko ek saath, sabko barabar thoda sa, kholta hai aur saare gauges padhta hai. Use $n$ numbers ka vector $v$ batata hai, khule valve ke liye 1 aur band ke liye 0, aur reading hai

$$\text{probe}(v) = J v$$

Yaani gauge $r$ khule valves $c$ par $J_{rc}$ ka sum dikhata hai. Trials mein paani lagta hai, isliye sirf `limit` trials ki ijaazat hai.

**`read_slopes(m, n, rows, cols, limit, probe)` likho.** `rows` aur `cols` $p$ lambai ke integer arrays hain: entry number $i$ row `rows[i]` aur column `cols[i]` par hai, dono 0 se gine hue. Koi jagah do baar nahi aati, aur jagahein kisi bhi kram mein aati hain. `probe(v)` ko `(n,)` shape ke NumPy array ke saath call karo; wo `(m,)` shape ka array deta hai. $p$ values ka array list ke kram mein return karo. List ki koi value 0 bhi nikal sakti hai.

`limit` sahi soch kar rakha gaya hai: ek seedha plan hai jo valves par ek baar chalta hai, valve 0 se valve $n - 1$ tak, pehle liya hua faisla kabhi nahi badalta, aur uska kaam isme hamesha ho jaata hai. Trials ki sabse chhoti ginti dhoondhna zaroori nahi.

Ek bhi trial zyada hua to program `Too many trials` ke saath ruk jaata hai. Vector mein 0 aur 1 ke alawa kuch ho to `Bad trial` ke saath.
