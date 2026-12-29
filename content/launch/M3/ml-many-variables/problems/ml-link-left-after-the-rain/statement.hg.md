Columns ke har pair ke liye wo correlation lautao jo baaki saare columns fix rakhne par bachta hai.

`X` me `n` din aur `d` columns hain. Column $j$ ko mean $m_j$ aur standard deviation $s_j$ (divisor `n`) se standardise karo:

$$u_{kj} = \frac{x_{kj} - m_j}{s_j}$$

Constant column zeros ban jaata hai. `d` by `d` matrix banao:

$$K = \frac{1}{n} U^\top U + \lambda I$$

$U$ me $u_{kj}$, aur $\lambda > 0$ diya hua. Do columns $i \ne j$ ke liye $p = \{i, j\}$ aur $r$ baaki sab. $K$ ke blocks se ($K_{pr}$: rows $p$, columns $r$):

$$B = K_{pp} - K_{pr} K_{rr}^{-1} K_{rp}$$

**Bacha hua link**:

$$\frac{B_{12}}{\sqrt{B_{11} B_{22}}}$$

`d` = 2 par $B$ khud $K$ hai.

**`links_left(X, lam)` likho.** `X` 2-D float array hai, har din ki row aur har quantity ka column; `lam` $\lambda$ hai.

**Saare pairs ke links ka `d` by `d` array return karo, diagonal par `1`.** Input ko mat badalna.

250 columns ho sakte hain (31,000 se zyada pairs), to har pair ke liye ye kaam dobara karna bahut dheema hai. Aas paas ka program cases padhta hai aur results print karta hai.
