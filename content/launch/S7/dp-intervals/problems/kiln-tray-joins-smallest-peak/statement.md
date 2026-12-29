Fuse a row of blocks into one so that the most expensive single step is as cheap as possible.

`n` blocks stand in a row, described by `n + 1` numbers: block `i` has left face `p[i-1]` and right face `p[i]`. Neighbouring blocks touch with faces of the same size.

- One firing fuses **two neighbouring blocks** into one. If the faces are `a | b` and `b | c`, the firing needs a heat of `a × b × c`, and the new block has faces `a` and `c`.
- There is one heat setting for the whole day. Every firing must need **no more** than that setting.

**Return the smallest setting with which all blocks can be fused into one.** You choose the order of firings.

Write the function `lowestHeat(p)` (in Python and C: `lowest_heat`) that returns it.
