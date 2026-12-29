Factorise borrow counts with confidence-weighted ALS, where no loan is only a weak "no".

$r_{ui}$ is how often person $u$ borrowed tool $i$. Every pair gets a wish $y_{ui}$ (1 if $r_{ui} > 0$, else 0) and trust $c_{ui} = 1 + \alpha \cdot r_{ui}$. Person rows $p_u$ and tool rows $q_i$ have `f` numbers; the guess is $p_u \cdot q_i$. The loss is over **all** pairs:

$$L = \sum_{u, i} c_{ui} \, (y_{ui} - p_u \cdot q_i)^2 + \lambda \left( \sum_u \|p_u\|^2 + \sum_i \|q_i\|^2 \right)$$

One **sweep**:

1. Keep all $q$ fixed and set every $p_u$ to the exact values that make $L$ smallest.
2. Keep the new $p$ fixed and set every $q_i$ likewise.

**Write `learn_from_loans(who, what, times, people, alpha, lam, Q, sweeps)`.** `who`, `what`, `times` are 1-D integer arrays: `who[j]` borrowed `what[j]` exactly `times[j]` times; missing pairs have $r = 0$. `Q` is the starting tool table `(tools, f)`; do not change it. **Return `P`** of shape `(people, f)`, **the final `Q`, and a list with $L$ after each sweep**.

Someone may have no loans, and a tool may never have been borrowed.
