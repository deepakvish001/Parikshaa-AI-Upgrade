Chhote **pilot** runs par scaling law fit karo, phir bade run ke allowed plans me se sabse kam predicted loss wala chuno.

Pilot `i` me `N_i` parameters the, usne `D_i` tokens padhe aur loss `L_i` par khatam hua. Powers $\alpha$ aur $\beta$ pata hain, to law

$$L(N, D) = E + A \cdot N^{-\alpha} + B \cdot D^{-\beta}$$

me teen unknowns $E$, $A$, $B$ hain. Unhe **least squares** se chuno: wo $\sum_i \big(L(N_i, D_i) - L_i\big)^2$ ko sabse chhota banayein. Unpar koi sign zabardasti nahi.

Phir `p` plans dekho. Plan `j` $N_j$ parameters $D_j$ tokens par train karta hai. Plan **allowed** hai jab teeno sach hon:

- flops: $6 \cdot N_j \cdot D_j \le C$,
- data: $D_j \le R \cdot U$, jahan `U` lab ke alag tokens ki ginti aur `R` har ek kitni baar padha ja sakta hai,
- memory: $16 \cdot N_j \le M$ bytes (2 weight ke, 2 gradient ke, 4 poori copy ke, 4 + 4 Adam ke do moments ke).

**`pick_plan(pilots, alpha, beta, plans, C, U, R, M)` likho.** `pilots` rows `N, D, L` ka `(k, 3)` array hai; `plans` rows `N, D` ka `(p, 2)` array. **Teen cheezein return karo:**

1. **sabse kam predicted loss** wale allowed plan ka number (1 se); tie par chhota number; koi allowed na ho to 0,
2. uska predicted loss, ya koi allowed na ho to 0,
3. fit ke errors ka root mean square, $\sqrt{\frac{1}{k}\sum_i \big(L(N_i, D_i) - L_i\big)^2}$.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
