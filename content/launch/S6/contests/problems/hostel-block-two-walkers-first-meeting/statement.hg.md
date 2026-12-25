Ek hostel block me `n` landings hain, number `1` se `n` tak, jinhe `n - 1` corridors jodte hain. Kisi bhi landing se kisi bhi landing tak ja sakte hain, isliye do landings ke beech bina dohraye ek hi raasta hai. Landing `i` (`i ≥ 2`) se landing `p_i` tak ek corridor hai.

`q` raaton me se har raat ek alag sawal hai. Aman landing `a` wale apne room se minute `s` par nikalta hai aur landing `b` tak raaste par chalta hai. Bina landing `c` wale apne room se minute `t` par nikalti hai aur landing `d` tak chalti hai. Dono ko har corridor me theek **1 minute per corridor** lagta hai, aur wo kabhi rukte ya palatte nahi.

Walker sirf nikalne wale minute se pahunchne wale minute tak dikhta hai, dono shaamil. Usse pehle aur baad me wo room ke andar hota hai. Dono **milte** hain jab ek hi waqt par ek hi jagah hon: kisi landing par, ya **corridor ke andar kahin bhi**.

**Har raat ke liye batao ki wo pehli baar kis minute par milte hain, uska double; aur kabhi na milein to `-1`.** Minute ka double hamesha poora number hota hai.

Function `meetTimes(n, parent, q, a, b, s, c, d, t)` likho (Python aur C me: `meet_times`) jo `q` jawab lautaye. `parent[i]` hi `p_i` hai, aur raat `j` hai `a[j], b[j], s[j], c[j], d[j], t[j]`.
