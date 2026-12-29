`n` actors aur `m` din hain, din `0` se `m-1`. `free[i]` ka bit `j` (value `2^j`) `1` hai jab actor `i` din `j` ko free ho, aur `senior[i]` `1` ho to actor `i` **senior** hai. **Crew** **theek `k` alag actors ka set jisme kam se kam ek senior ho**. Wo kisi din tabhi shoot kar sakti hai jab uske **saare** actors free hon.

**`0` se `m` tak har `d` ke liye batao kitni crews ke paas theek `d` shooting days hain, modulo 998244353.** Same number wale actors alag actors hain, aur crew ke andar order matter nahi karta.

Function `crewCounts(m, k, free, senior)` likho (Python aur C me: `crew_counts`) jo ye `m + 1` counts lautaye.
