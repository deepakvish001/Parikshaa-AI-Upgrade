Ek court ke calendar me din `1..T` hain. `n` hearings maangi gayi hain. Hearing `i` ko courtroom `l[i]` se `r[i]` tak har din chahiye, dono din shaamil. Ek din me room sirf ek hearing le sakta hai.

**Window** dinon ka ek block `x..y` hai jisme `1 ≤ x ≤ y ≤ T`. Window ka **load** un hearings ki sabse badi ginti hai jo poori tarah uske andar hain aur sab ho sakti hain, koi do ek hi din par nahi.

**Saari `T·(T+1)/2` windows ka load jodo.** Sum ko modulo `1000000007` print karo.

Function `totalHearings(T, l, r)` likho (Python aur C me: `total_hearings`).
