$A x_k = b_k$ ke solutions ka weighted sum aur `A` aur `B` ke respect me uske gradients lautao.

`n` × `n` table $A$ batati hai ki `n` kamron ke beech garmi kaise leak hoti hai: temperatures $x$ ke liye $A x$ garmi chahiye. `m` din hain, har din ki garmi $b_k$ aur weights $c_k$. Score:

$$J = \sum_{k=1}^{m} c_k \cdot x_k, \qquad A x_k = b_k$$

$A$ har din same hai.

**`score_and_slopes(A, B, C)` likho.** `B`, `C` ki shape `(m, n)` hai: row $k$ $b_k$ aur $c_k$.

**Teen cheezein return karo:**

- number $J$;
- `GA`, `(n, n)`: $\partial J / \partial A_{ij}$, saare cells alag variables;
- `GB`, `(m, n)`: $\partial J / \partial B_{kj}$.

$A$ ka hamesha inverse hai, par symmetric hona zaroori nahi aur diagonal me zeros ho sakte hain. Inputs ko mat badalna. 180 kamron me $A$ ke 32400 cells me har ek ke liye dobara solve karna bahut dheema hai.
