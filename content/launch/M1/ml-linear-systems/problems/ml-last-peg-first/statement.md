An old string instrument has `n` strings and `n` pegs, numbered from 0. Turning a peg moves its own string, and it also pulls on some strings **before** it. It never moves a string after it.

The table `U` has `n` rows and `n` columns. For $j \ge i$, the number $U_{ij}$ says how far string $i$ moves when peg $j$ makes one full turn. The numbers **below** the diagonal ($j < i$) are old pencil notes. They mean nothing, so ignore them.

The player has `k` tunes. Column $c$ of the table `B` says how far each string must move for tune $c$. If $X_{jc}$ is the turn of peg $j$ for tune $c$, then for every string $i$

$$\sum_{j=i}^{n-1} U_{ij} \cdot X_{jc} = B_{ic}$$

**Write `peg_turns(U, B)`.** `U` is an `n × n` float array and `B` is an `n × k` float array. Return the `n × k` array `X`. A turn may be negative or a fraction. Each tune starts from the same untouched instrument. Ready NumPy calls are allowed, but they know nothing about the pencil notes. Do not change the inputs.

The program around your function reads the cases and prints the results.
