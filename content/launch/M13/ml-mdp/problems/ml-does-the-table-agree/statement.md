Class 8 has made a board game. On every square a player picks one of `A` moves, wins some points, and a spinner decides the next square. Meera always plays the same **plan**: on square $s$ she picks move $\pi(s)$. She has written a table `V` that says how many points each square is worth when she follows her plan.

You can test such a table without playing at all. Look one move ahead from every square:

$$L_s = R_{s,\pi(s)} + \gamma \sum_{s'} P_{s,\pi(s),s'}\, V_{s'}$$

Here $R_{s,a}$ is the points of move $a$ on square $s$, $P_{s,a,s'}$ the chance to land on square $s'$, and $\gamma$ the discount of later points. In a true table $L_s$ is equal to $V_s$ on every square. The **gap** of a square is $|L_s - V_s|$, and the largest gap $g$ also limits how far the table can be from the truth: no entry is wrong by more than

$$\text{bound} = \frac{g}{1 - \gamma}$$

**Write `check_table(P, R, plan, V, gamma, tol)`.** `P` has shape `(S, A, S)`, `R` shape `(S, A)`, `plan` holds one move for each square and `V` one float. Return four things: the square with the largest gap, that gap, the bound, and `True` if the largest **gap** is at most `tol`, else `False`. Squares and moves are numbered from 0. Gaps that differ by less than `0.000000001` count as equal; then return the smallest square number.

The program around your function reads the cases and prints the results.
