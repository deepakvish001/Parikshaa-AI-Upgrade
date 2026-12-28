Ek lab ne kuch chhote **pilot** models chalaaye hain. Pilot `i` mein `N_i` parameters the, usne `D_i` tokens padhe aur loss `L_i` par khatam hua. Powers $\alpha$ aur $\beta$ pata hain, isliye niyam

$$L(N, D) = E + A \cdot N^{-\alpha} + B \cdot D^{-\beta}$$

mein teen unknown hain: $E$, $A$, $B$. Inhe **least squares** se chuno: ye $\sum_i \big(L(N_i, D_i) - L_i\big)^2$ ko sabse chhota banate hain. Inke sign par koi rok nahi hai.

Phir team bade run ke `p` plans dekhti hai. Plan `j` $N_j$ parameters ko $D_j$ tokens par train karta hai. Plan tab **allowed** hai jab teeno baatein sach hon:

- flops: $6 \cdot N_j \cdot D_j \le C$,
- data: $D_j \le R \cdot U$, jahan `U` lab ke paas alag alag tokens ki ginti hai aur `R` ye ki har token kitni baar padha ja sakta hai,
- memory: $16 \cdot N_j \le M$ bytes (2 weight ke, 2 uske gradient ke, 4 poori copy ke, 4 + 4 Adam ke do moments ke).

**`pick_plan(pilots, alpha, beta, plans, C, U, R, M)` likho.** `pilots` ek `(k, 3)` array hai jiski rows `N, D, L` hain; `plans` ek `(p, 2)` array hai jiski rows `N, D` hain. Teen cheezein return karo:

1. us allowed plan ka number (1 se) jiska **predicted loss sabse kam** hai; barabar hone par chhota number; koi plan allowed na ho to 0,
2. uska predicted loss, ya koi plan allowed na ho to 0,
3. fit ki galtiyon ka root mean square, $\sqrt{\frac{1}{k}\sum_i \big(L(N_i, D_i) - L_i\big)^2}$.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
