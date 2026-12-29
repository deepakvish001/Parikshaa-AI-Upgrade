**Har ride ke liye batao ant me kitni lamps jali hain.** `n` stations ek tree hain: `1` ko chhodkar har station ka **parent** station `1` ke ek kadam paas.

Har station `1` se `n` tak ka ek type bhejta hai, aur cab me har type ki ek lamp. Station par uske type ki lamp **toggle** hoti hai.

`q` events:

- `1 x t`: station `x` ab type `t` bhejta hai (same bhi ho sakta hai).
- `2 u v`: train saari lamps band karke `u` se sabse chhote raaste se `v` jaati hai; raaste ka har station, `u` aur `v` samet, ek baar toggle karta hai.

Rides se stations nahi badalte.

`lampsLit(n, types, parents, events)` likho (Python aur C me: `lamps_lit`) jo kram se jawab lautaye.
