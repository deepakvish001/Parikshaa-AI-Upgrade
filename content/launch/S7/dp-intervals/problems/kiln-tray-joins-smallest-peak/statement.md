At a brick kiln, `n` clay blocks stand in a row. Each block has a left face and a right face. Neighbouring blocks touch with faces of the same size. So the row is described by `n + 1` numbers: block `i` has left face `p[i-1]` and right face `p[i]`.

One firing fuses **two neighbouring blocks** into one. If the faces are `a | b` and `b | c`, the firing needs a heat of `a × b × c`, and the new block has faces `a` and `c`.

The kiln has one heat setting for the whole day. Every firing must need **no more** than that setting.

**Find the smallest setting with which all blocks can be fused into one.** You choose the order of firings.

Write the function `lowestHeat(p)` (in Python and C: `lowest_heat`) that returns it.
