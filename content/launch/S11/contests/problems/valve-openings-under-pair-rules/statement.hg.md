Ek engine test stand par `n` valves hain. Har valve `i` ko ek **opening** `t_i` milti hai, `0` se `K` tak ka integer. Safety sheet me `m` rules hain, aur har rule do valves `u` aur `v` (ye same valve bhi ho sakte hain) aur ek number `c` ke baare me hai:

- type `1`: `t_u + t_v ≤ c` (dono valves ek fuel line share karte hain),
- type `2`: `t_u + t_v ≥ c` (dono milkar kaafi fuel dein),
- type `3`: `t_u - t_v ≤ c` (ek ko doosre se bahut zyada nahi khol sakte).

**Aisi openings nikalo jo saare rules maanein, ya batao ki aisi koi nahi hai.** Agar kai settings chalti hain, to koi bhi ek de sakte ho.

Function `valveSettings(n, k, rules)` likho (Python aur C me: `valve_settings`) jo `n` openings lautaye, ya koi na ho to khaali list.
