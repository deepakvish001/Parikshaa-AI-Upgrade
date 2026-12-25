Ek metro network me `n` stations hain. Usme koi loop nahi: station `1` ko chhodkar har station ek track se apne **parent** station se juda hai, jo station `1` ke ek kadam paas hai. Isliye kisi bhi do stations ke beech sabse chhota raasta theek ek hai.

Har station ek type ka signal bhejta hai, `1` se `n` tak ka ek number. Driver ki cab me har type ki ek batti hai. Train jab station par hoti hai to us station ke type ki batti **palat jaati hai**: band thi to jal jaati hai, jali thi to band ho jaati hai.

Ek ke baad ek `q` events aate hain:

- `1 x t`: ab se station `x` type `t` bhejta hai. Ho sakta hai uska type pehle se yahi ho.
- `2 u v`: ek train `u` se shuru hoti hai, saari battiyan band, aur sabse chhote raaste se `v` jaati hai. Raaste ka har station ek batti ek baar palatta hai, `u` aur `v` bhi.

**Har ride ke liye batao ki ant me kitni battiyan jali hain.** Rides se stations nahi badalte.

Function `lampsLit(n, types, parents, events)` likho (Python aur C me: `lamps_lit`) jo jawab kram se lautaye.
