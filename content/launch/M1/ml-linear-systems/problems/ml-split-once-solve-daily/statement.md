A map office watches `n` marks on a hillside with `n` instruments. The table `A` never changes: $A_{ij}$ says how much a shift of mark $j$ changes instrument $i$. Every day brings a new column of readings, and the office wants the shifts of the marks.

The costly work on `A` should be done **once**. Split it into three parts:

- `order`: row `i` of the reordered table is row `order[i]` of `A`;
- `L`: an `n × n` table with ones on the diagonal and zeros above it;
- `U`: an `n × n` table with zeros below the diagonal;

so that for all $i, j$

$$A_{\text{order}[i],\, j} = \sum_{m=0}^{n-1} L_{im} \cdot U_{mj}$$

The order is fixed by one rule. At step $c$ (from 0), the first $c$ columns are already cleared. Among the rows from place $c$ down, take the one whose number in column $c$ is largest in **size**, and let it change places with the row at place $c$. Sizes less than `0.000000001` below the largest count as equal to it, and then the **topmost** of these rows is taken.

**Write two functions.**

- `split(A)` returns `order` (a 1-D integer array), `L` and `U`.
- `solve_days(order, L, U, B)` gets the parts and the `n × k` array `B`, one column for each day, and returns the `n × k` array `X` with $A X = B$. It never sees `A`.

Ready NumPy calls are allowed in both functions, but NumPy has no ready call for `split`.

`A` always has exactly one answer for each day. Do not change the inputs.

The program around your functions reads the cases and prints the results.
