Check whether a table of state values really belongs to a fixed plan (policy), by looking one move ahead from every square.

**Write `check_table(P, R, plan, V, gamma, tol)`.** `P` has shape `(S, A, S)`, `R` shape `(S, A)`, `plan` holds one move per square, `V` one float per square. $R_{s,a}$ is the points of move $a$ on square $s$, $P_{s,a,s'}$ the chance to land on $s'$, $\gamma$ the discount. With $\pi(s)$ the planned move:

$$L_s = R_{s,\pi(s)} + \gamma \sum_{s'} P_{s,\pi(s),s'}\, V_{s'}$$

In a true table $L_s = V_s$ everywhere. The **gap** of a square is $|L_s - V_s|$. With the largest gap $g$:

$$\text{bound} = \frac{g}{1 - \gamma}$$

**Return four things:** the square with the largest gap, that gap, the bound, and `True` if the largest **gap** is at most `tol`, else `False`. Squares and moves are numbered from 0. Gaps that differ by less than `0.000000001` are equal; then return the smallest square number.
