A lab has run a few small **pilot** models. Pilot `i` had `N_i` parameters, read `D_i` tokens and ended with loss `L_i`. The powers $\alpha$ and $\beta$ are known, so the law

$$L(N, D) = E + A \cdot N^{-\alpha} + B \cdot D^{-\beta}$$

has three unknowns $E$, $A$, $B$. Choose them by **least squares**: they make $\sum_i \big(L(N_i, D_i) - L_i\big)^2$ the smallest. No sign is forced on them.

Then the team looks at `p` plans for the big run. Plan `j` trains $N_j$ parameters on $D_j$ tokens. A plan is **allowed** when all three hold:

- flops: $6 \cdot N_j \cdot D_j \le C$,
- data: $D_j \le R \cdot U$, where `U` is the number of different tokens the lab owns and `R` how many times each may be read,
- memory: $16 \cdot N_j \le M$ bytes (2 for the weight, 2 for its gradient, 4 for a full copy, 4 + 4 for the two Adam moments).

**Write `pick_plan(pilots, alpha, beta, plans, C, U, R, M)`.** `pilots` is a `(k, 3)` array of rows `N, D, L`; `plans` is a `(p, 2)` array of rows `N, D`. Return three things:

1. the number (from 1) of the allowed plan with the **smallest predicted loss**; on a tie the smaller number; 0 when no plan is allowed,
2. its predicted loss, or 0 when no plan is allowed,
3. the root mean square of the fit's errors, $\sqrt{\frac{1}{k}\sum_i \big(L(N_i, D_i) - L_i\big)^2}$.

The program around your function reads the cases and prints the results.
