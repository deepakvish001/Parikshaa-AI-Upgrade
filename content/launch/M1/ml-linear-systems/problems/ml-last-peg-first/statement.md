Solve $U X = B$ by using only the diagonal and the entries above it.

There are `n` strings and `n` pegs, numbered from 0. Turning peg $j$ moves its own string and some strings **before** it, never one after it.

`U` is `n × n`. For $j \ge i$, $U_{ij}$ says how far string $i$ moves when peg $j$ makes one full turn. The entries **below** the diagonal ($j < i$) are old notes: ignore them.

There are `k` tunes. Column $c$ of `B` says how far each string must move for tune $c$. With $X_{jc}$ the turn of peg $j$ for tune $c$, for every string $i$

$$\sum_{j=i}^{n-1} U_{ij} \cdot X_{jc} = B_{ic}$$

**Write `peg_turns(U, B)`.** `U` is an `n × n` float array and `B` an `n × k` float array.

**Return the `n × k` array `X`.** A turn may be negative or a fraction. Each tune starts from the same untouched instrument.

Ready NumPy calls are allowed, but they know nothing about the old notes. Do not change the inputs. The surrounding program reads the cases and prints the results.
