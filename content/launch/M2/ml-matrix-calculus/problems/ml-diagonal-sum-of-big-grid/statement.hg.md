Ek shahar mein `m` dukaanein hain. Kaun kisko customer bhejta hai, iska model ek grid rakhta hai jisme har dukaan ki ek row aur ek column hai:

$$G = A \, X \, B \, X^\top C$$

Square matrix ka **trace** uske diagonal ka sum hai, upar baayein se neeche daayein tak. Yahan $\text{tr}(G)$ har dukaan ke wo customers jodta hai jo wo khud ko hi bhejti hai. Table `X` wo hai jo model seekhta hai, isliye ye bhi jaanna hai ki trace `X` ki har entry ke saath kaise badalta hai.

**`trace_and_slope(A, X, B, C)` likho.** Shapes hain `A` `(m, n)`, `X` `(n, p)`, `B` `(p, p)` aur `C` `(n, m)`. Inme se kisi ka symmetric hona zaroori nahi. Do cheezein return karo:

- number $\text{tr}(A X B X^\top C)$;
- `(n, p)` shape ka array jiski row $i$ aur column $j$ wali entry us number ka $X_{ij}$ ke hisaab se derivative hai.

Dukaanein 20000 tak ho sakti hain, aur tab `G` mein 400 million entries hain: tumhari memory se zyada. Numbers `n` aur `p` chhote hain. Inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
