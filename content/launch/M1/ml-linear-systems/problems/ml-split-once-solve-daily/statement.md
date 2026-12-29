Split `A` once into `L` and `U`, then solve every day's equations from those parts.

`A` is `n × n` and never changes: $A_{ij}$ says how much a shift of mark $j$ changes instrument $i$. Each day brings a new column of readings, and we want the shifts.

The parts:

- `order`: row `i` of the reordered table is row `order[i]` of `A`;
- `L`: `n × n`, ones on the diagonal, zeros above it;
- `U`: `n × n`, zeros below the diagonal;

so that for all $i, j$

$$A_{\text{order}[i],\, j} = \sum_{m=0}^{n-1} L_{im} \cdot U_{mj}$$

One rule fixes the order. At step $c$ (from 0), the first $c$ columns are already cleared. Among the rows from place $c$ down, take the one whose number in column $c$ is largest in **size**, and swap it with the row at place $c$. Sizes less than `0.000000001` below the largest count as equal to it; then take the **topmost** of these rows.

**Write two functions.**

- `split(A)` returns `order` (a 1-D integer array), `L` and `U`.
- `solve_days(order, L, U, B)` gets the parts and the `n × k` array `B`, one column per day, and returns the `n × k` array `X` with $A X = B$. It never sees `A`.

Ready NumPy calls are allowed, but NumPy has none for `split`. `A` always has exactly one answer per day. Do not change the inputs. The surrounding program reads the cases and prints the results.
