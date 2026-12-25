The wall of a round mine shaft is made of `n` steel panels. Going round the shaft, panel `1` is followed by panel `2`, and so on, and panel `n` is followed by panel `1` again. Every panel can be drilled at `m` heights, `1, 2, ..., m`. Drilling a hole in panel `i` at height `h` costs `cost[i][h]`.

An alarm cable must go once round the shaft as a closed ring. **It needs exactly one hole in every panel.** Between two panels that follow each other the cable crosses a seam. If the holes on the two sides of seam `i` are at heights `x` and `y`, the cable there costs `bend[i] · |x - y|`. Seam `i` lies between panel `i` and panel `i + 1`, and seam `n` lies between panel `n` and panel `1`.

**Find the smallest total cost of the holes and the cable.**

Write the function `cheapestRing(n, m, bend, cost)` (in Python and C: `cheapest_ring`) that returns this number.
