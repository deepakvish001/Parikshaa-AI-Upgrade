`n` electric poles stand along a straight road. Pole `i` is at metre `pos[i]` and serves `w[i]` houses. Every pole takes its power from one **source pole**. A pole that takes power from pole `p` needs `w[i] · |pos[i] - pos[p]|` metres of house wire. At the start every pole takes power from pole `1`.

The engineer writes `q` entries:

- `1 l r p`: every pole from `l` to `r` now takes its power from pole `p`. Pole `p` may be inside or outside `l..r`.
- `2 l r`: find the total metres of house wire needed by poles `l` to `r`.

**Answer every entry of type 2.**

Write the function `wireCost(n, pos, w, ops)` (in Python and C: `wire_cost`) that returns the answers in order.
