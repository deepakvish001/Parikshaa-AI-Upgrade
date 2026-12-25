Film unit me `n` actors hain aur `m` din ka shooting plan hai, din `0` se `m-1` tak. Actor `i` ka ek number `free[i]` hai: uska bit `j` (jiski value `2^j` hai) `1` hota hai jab actor din `j` ko free ho. `senior[i]` `1` ho to actor `i` **senior** hai.

**Crew** matlab **theek `k` alag actors ka set jisme kam se kam ek senior ho**. Crew kisi din tabhi shoot kar sakti hai jab uske **saare** actors us din free hon.

**Har `d` ke liye, `0` se `m` tak, batao kitni crews ke paas theek `d` shooting days hain, modulo 998244353.** Same number wale actors alag actors hain, aur crew ke andar order matter nahi karta.

Function `crewCounts(m, k, free, senior)` likho (Python aur C me: `crew_counts`) jo ye `m + 1` counts lautaye.
