Under range changes of the source pole, report the total house wire needed by a range.

`n` poles stand along a road. Pole `i` is at metre `pos[i]` and serves `w[i]` houses. Every pole takes power from one **source pole**. A pole fed from pole `p` needs `w[i] · |pos[i] - pos[p]|` metres of wire. At the start every pole is fed from pole `1`.

There are `q` entries:

- `1 l r p`: every pole from `l` to `r` now takes power from pole `p`, which may be inside or outside `l..r`.
- `2 l r`: find the total metres of wire needed by poles `l` to `r`.

**Answer every entry of type 2.**

Write the function `wireCost(n, pos, w, ops)` (in Python and C: `wire_cost`) that returns the answers in order.
