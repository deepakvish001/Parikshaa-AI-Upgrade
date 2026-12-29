$\text{tr}(A X B X^\top C)$ aur `X` ke respect me uska gradient lautao, badi matrix banaye bina.

`m` shops par grid hai

$$G = A \, X \, B \, X^\top C$$

**Trace** diagonal ka jod hai.

**`trace_and_slope(A, X, B, C)` likho.** Shapes: `A` `(m, n)`, `X` `(n, p)`, `B` `(p, p)`, `C` `(n, m)`. Kisi ka symmetric hona zaroori nahi.

**Do cheezein return karo:**

- number $\text{tr}(A X B X^\top C)$;
- shape `(n, p)` ka array jiski entry $(i, j)$ $X_{ij}$ ke respect me derivative hai.

20000 shops ho sakti hain, tab `G` me 400 million entries hongi, tumhari memory se zyada. `n` aur `p` chhote hain. Inputs ko mat badalna. Aas paas ka program cases padhta hai aur results print karta hai.
