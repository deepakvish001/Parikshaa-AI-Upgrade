**`q` raaton me har ek ke liye batao ki dono walkers pehli baar kis minute par milte hain, uska double; aur kabhi na milein to `-1`.** Minute ka double hamesha poora number hota hai.

- `n` landings hain, number `1` se `n`, jinhe `n - 1` corridors jodte hain, to do landings ke beech bina dohraye ek hi raasta hai. Landing `i` (`i ≥ 2`) se landing `p_i` tak corridor hai.
- Aman landing `a` se minute `s` par nikalkar landing `b` tak chalta hai. Bina landing `c` se minute `t` par nikalkar landing `d` tak chalti hai.
- Dono ko theek **1 minute per corridor** lagta hai, aur wo kabhi rukte ya palatte nahi.
- Walker sirf nikalne wale minute se pahunchne wale minute tak dikhta hai, dono shamil.
- Dono **milte** hain jab ek hi waqt par ek hi jagah hon: kisi landing par, ya **corridor ke andar kahin bhi**.

`meetTimes(n, parent, q, a, b, s, c, d, t)` likho (Python aur C me: `meet_times`) jo `q` jawab lautaye. `parent[i]` hi `p_i` hai, aur raat `j` hai `a[j], b[j], s[j], c[j], d[j], t[j]`.
