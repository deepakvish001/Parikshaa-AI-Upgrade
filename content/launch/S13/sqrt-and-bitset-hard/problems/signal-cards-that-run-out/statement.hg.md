**Har wish ke liye wo aakhri minute batao jab tak use ab tak ke cards se kiya ja sakta hai, ya `0`.** `n` signals hain, red ya green. Card par teen alag signals; har use theek wahi teen badalta hai. Cards kitni bhi baar, kisi bhi kram me.

`q` me se line `i` minute `i` par likhi jaati hai:

- `1 e a b c`: signals `a, b, c` wala card aata hai aur minute `e` tak (shaamil) chalta hai.
- `2 k s_1 ... s_k`: wish: ant me **theek** ye `k` signals badle hon, baaki pehle jaise.

Wish ka saara kaam ek hi minute me, us waqt chalne wale cards se. Abhi bhi na ho sake to `0`. Wish kuch nahi badalti.

`lastMinutes(n, events)` likho (Python aur C me: `last_minutes`) jo kram se jawab lautaye.
