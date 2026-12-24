A forest guard measures trees one after another. The `i`-th tree has height `h[i]`.

After measuring `t` trees, the **tall group** is the tallest one third of them, rounded up: it has `k = (t + 2) / 3` trees (rounded down). The **cut-off** is the height of the shortest tree in the tall group.

**After each new tree, give the cut-off.**

Write the function `cutOffs(h)` (in Python and C: `cut_offs`) that returns one cut-off for every tree.
