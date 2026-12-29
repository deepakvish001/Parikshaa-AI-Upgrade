Gate `1` par rooted tree me har gate ke theek pehle wala gate batao.

- `n` gates `n - 1` channels se jude hain. Gate `1` ka paani har gate tak pahunchta hai.
- Har channel ek jodi `u v` hai, par **ye nahi likha ki paani kis taraf behta hai**: `u` gate `1` ke paas wali taraf ho sakta hai, ya `v`.

**Har gate ka feeder (theek pehle wala gate) nikaalo.** Gate `1` ka koi feeder nahi, to gate `1` ke liye `0` likho.

Function `feeders(n, u, v)` likho. Ye `n` numbers lautata hai: gate `1`, gate `2`, ..., gate `n` ka feeder.
