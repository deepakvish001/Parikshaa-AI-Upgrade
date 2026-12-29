**Har miner ke liye wo pehla din batao jab `a` se `b` tak ka walk lamp ko odd baar flip kare, ya `-1`.** Mine me `n` caves hain aur koi tunnel khuli nahi. Din `d` par, `d = 1, 2, ..., m`, `u[d]` aur `v[d]` ke beech two-way tunnel khulti hai aur khuli rehti hai.

Tunnel se har guzarna lamp flip karta hai; aur kuch nahi badalta.

`q` miners hain. Miner `j` cave `a` se **jalte** lamp ke saath chalta hai aur `b` me **bujhe** lamp ke saath pahunchna hai. Caves aur tunnels dohra sakta hai, aur `b` se guzar kar aage bhi ja sakta hai. Us din tak khuli tunnels, us din wali bhi, use hoti hain.

Din `m` ke baad bhi walk na ho to jawab `-1`.

`lampDays(n, tunnels, miners)` likho (Python aur C me: `lamp_days`) jo order me jawab lautaye.
