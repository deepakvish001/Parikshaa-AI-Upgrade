Ek gang ke `m` members ke badge numbers `p_1, ..., p_m` hain. Inme se kuch barabar ho sakte hain, kyunki gang badges ki copy banata hai. Members ek godown me ek ke theek baad ek ghuse, **kisi anjaan order** me.

Ise chhupane ke liye kisi ne gate log badal diya: har gang member ke badge number me **ek hi** poora number `d` joda gaya. `d` pata nahi hai, aur wo negative ya zero bhi ho sakta hai. Baaki logon ki entries nahi badli gayin. Ab log me `t_1, ..., t_n` dikhta hai.

To block `t_s, ..., t_{s+m-1}` gang ho sakta hai agar kisi ek number `d` ke liye wo block, kisi order me, theek `p_1 + d, ..., p_m + d` ho, har value utni hi baar jitni roster me.

**Wo starting positions `s` gino jahan gang ho sakta hai, aur sabse chhota aisa `s` batao.**

Function `hiddenRoster(m, n, p, t)` likho (Python aur C me: `hidden_roster`) jo ginti aur sabse chhota start lautaye.
