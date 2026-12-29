Shifted log me un positions ko gino jahan gang ho sakta hai, aur sabse chhoti batao.

- Gang ke badge numbers `p_1, ..., p_m` hain; kuch barabar ho sakte hain.
- `m` members ek ke theek baad ek ghuse, **kisi anjaan order** me.
- Log me har gang badge me **ek hi** poora number `d` (anjaan, negative ya zero bhi) joda gaya. Baaki logon ki entries nahi badli.
- Log `t_1, ..., t_n` dikhata hai.

Block `t_s, ..., t_{s+m-1}` gang ho sakta hai agar kisi ek `d` ke liye wo, kisi order me, theek `p_1 + d, ..., p_m + d` ho, har value utni hi baar jitni roster me.

Function `hiddenRoster(m, n, p, t)` likho (Python aur C me: `hidden_roster`). **Aise starts `s` ki ginti aur sabse chhota start return karo.**
