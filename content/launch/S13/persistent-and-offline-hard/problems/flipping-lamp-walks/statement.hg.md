Ek purani mine me `n` caves hain, number `1` se `n` tak, aur koi tunnel khuli nahi hai. Day `d` par, `d = 1, 2, ..., m` ke liye, caves `u[d]` aur `v[d]` ke beech ek tunnel khulti hai. Khuli tunnel hamesha khuli rehti hai aur dono directions me chalti hai.

Miners ke paas purane lamps hain jinka switch dheela hai. Miner jab bhi ek tunnel se guzarta hai, uska lamp palat jaata hai: jal raha ho to bujh jaata hai, aur bujha ho to jal jaata hai. Lamp aur kisi cheez se nahi badalta.

`q` miners hain. Miner `j` cave `a` se **jalte** lamp ke saath nikalta hai, aur use cave `b` me **bujhe** lamp ke saath pahunchna hai. Wo jitna chahe utna chal sakta hai, aur wahi cave aur wahi tunnel kai baar use kar sakta hai. Wo `b` se guzar kar aage bhi ja sakta hai.

**Har miner ke liye wo pehla day batao jab aisa rasta possible hai.** Us day tak khuli saari tunnels use ho sakti hain, us day ki tunnel bhi. Agar day `m` ke baad bhi aisa rasta nahi hai, to jawab `-1` hai.

Function `lampDays(n, tunnels, miners)` likho (Python aur C me: `lamp_days`) jo saare jawab order me lautaye.
