Ek deep-space probe ka control room uski wiring plan kar raha hai. Probe me `n` modules hain. Ek purane log me `m` cables kram se likhe hain; cable `i` modules `u_i` aur `v_i` ko jodta hai. Same do modules kai cables me aa sakte hain.

Engineers log ka ek **lagataar hissa** (run) lagayenge: saare cables `l, l+1, …, r`, aur koi nahi. Run tabhi ud sakta hai jab dono niyam poore hon:

1. har module lage hue cables se har doosre module tak pahunch sake;
2. har module ko power rail **A** ya **B** diya ja sake taaki har laga hua cable alag rails wale do modules ko jode.

**Aise runs `(l, r)` gino jinme `1 ≤ l ≤ r ≤ m` hai aur jo ud sakte hain.** Do runs alag hain agar `l` ya `r` alag hai, chahe unme cables ek jaise hon.

Function `countRuns(n, edges)` likho (Python aur C me: `count_runs`) jo aise runs ki ginti lautaye.
