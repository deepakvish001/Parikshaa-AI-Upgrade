Ek purani building mein `n` kamre hain. Table $A$, shape `(n, n)`, batati hai ki unke beech garmi kaise risti hai: jab kamron ka temperature $x$ ho, to heaters ko $A x$ garmi deni padti hai. Isliye jis din garmi $b$ hai, us din temperatures wo $x$ hain jo $A x = b$ ko solve karta hai.

Kul `m` din hain. Din $k$ ki apni garmi $b_k$ hai aur apni importance $c_k$, har kamre ke liye ek number. Score sab kuch jodta hai:

$$J = \sum_{k=1}^{m} c_k \cdot x_k, \qquad A x_k = b_k$$

Table $A$ saare dinon mein ek hi hai. Maalik poochta hai: agar $A$ ka ek cell ya ek heater thoda badle, to $J$ kaise badlega?

**`score_and_slopes(A, B, C)` likho.** `B` aur `C` ka shape `(m, n)` hai: row $k$ hi $b_k$ aur $c_k$ hai. Teen cheezein return karo:

- number $J$;
- array `GA`, shape `(n, n)`, jisme $\partial J / \partial A_{ij}$ hai; $A$ ke saare cells alag alag variables hain;
- array `GB`, shape `(m, n)`, jisme $\partial J / \partial B_{kj}$ hai.

$A$ ka inverse hamesha hota hai, par uska symmetric hona zaroori nahi aur uske diagonal mein zero ho sakte hain. Inputs ko mat badalna. 180 kamron mein $A$ ke 32400 cells mein se har ek ke liye building dobara solve karna bahut dheema hai.
