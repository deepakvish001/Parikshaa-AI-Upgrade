Har query ke liye `u` se `t` ke raaste ka agla village batao.

- `n` villages `n - 1` roads se jude hain, kisi bhi do ke beech ek hi raasta.
- `1` ke alawa har village `v` se road upper village `parent[v]` tak hai, jo village `1` ke ek step paas hai.

**Har query `(u, t)` ke liye batao ki `t` ki taraf `u` se nikalne par pehla village kaunsa aata hai.** `u` aur `t` same hon to jawab `u` hai.

Function `nextVillages(n, parent, queries)` likho (Python aur C me: `next_villages`) jo har query ka ek village lautaye.
