Palm leaves stand in one line on a rack in a conservation room. Each leaf has a **strength**. Four kinds of things happen:

- `1 l r x`: damp reaches the leaves at places `l` to `r`. Each of them loses `x` strength. A leaf whose strength becomes `0` or less **crumbles** and is taken away, and the line closes up. Report how many leaves crumbled.
- `2 l r p`: lift the leaves at places `l` to `r` as one block, and put it back right after the first `p` of the remaining leaves.
- `3 p x`: stand a new leaf of strength `x` right after the first `p` leaves.
- `4 l r`: report the total strength of the leaves at places `l` to `r`.

The rack changes size all the time, so the numbers in a command may be larger than the line:

- A stretch `l` to `r` covers only the places that exist. If the line has fewer than `l` leaves, the stretch is empty.
- If `p` is larger than the number of leaves it counts in (the remaining ones in kind `2`), it means the end of the line.

**Answer every event of kind `1` and `4`.** Write the function `dampDamage(a, ops)` (in Python and C: `damp_damage`) that returns the answers in order.
