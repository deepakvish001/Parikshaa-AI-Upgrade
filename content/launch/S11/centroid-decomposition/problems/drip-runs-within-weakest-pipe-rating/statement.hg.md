Ek kuan `n` drip junctions ke zariye anaar ke khet ko paani deta hai. Junctions `n - 1` pipes se jude hain, isliye kisi bhi do junctions ke beech theek ek raasta hai. Har pipe ka ek **friction** hai (wo kitna pressure kha jaati hai) aur ek **rating** (wo zyada se zyada kitna pressure jhel sakti hai).

Sukhdev do junctions ke beech paani bhejna chahta hai. Pump ko poore raaste ke total friction par set karna padta hai, aur wo pressure raaste ki har pipe tak pahunchta hai. Isliye run **safe** hai agar **raaste ke friction ka sum raaste ki sabse chhoti rating se zyada na ho**.

**Alag junctions ke wo unordered pairs gino jinka run safe hai.**

Function `count_runs(n, u, v, f, r)` (C++, Java aur JavaScript me: `countRuns`) likho. Pipe `i` junctions `u[i]` aur `v[i]` ko jodti hai, friction `f[i]` aur rating `r[i]` ke saath.
