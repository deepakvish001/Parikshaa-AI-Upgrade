**Gino ki kitne scouts ke haath me baton kam se kam ek baar aata hai.** Place `0` wala scout bhi gina jaata hai.

- `n` scouts gol ghere me places `0, 1, ..., n - 1` par clockwise baithe hain. Place `n - 1` ke baad phir place `0` aata hai.
- Shuru me baton place `0` wale scout ke paas hai.
- Ek card par `m` numbers hain: `a_1, ..., a_m`. Har throw me baton clockwise card ke agle number jitni places aage jaata hai: pehle `a_1` places, phir `a_2` places, aise hi.
- `a_m` ke baad card `a_1` se dobara shuru hota hai. Game **kabhi nahi rukta**.

Function `holders(n, a)` likho jo ye ginti lautaye.
