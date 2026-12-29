`n` valves hain. Har valve `i` ko ek **opening** `t_i` milti hai, `0` se `K` tak ka integer. `m` rules hain, har ek do valves `u` aur `v` (same bhi ho sakte hain) aur ek number `c` ke baare me:

- type `1`: `t_u + t_v ≤ c`,
- type `2`: `t_u + t_v ≥ c`,
- type `3`: `t_u - t_v ≤ c`.

**Aisi openings nikalo jo saare rules maanein, ya batao ki aisi koi nahi hai.** Agar kai settings chalti hain, to koi bhi ek de sakte ho.

Function `valveSettings(n, k, rules)` likho (Python aur C me: `valve_settings`) jo `n` openings lautaye, ya koi na ho to khaali list.
