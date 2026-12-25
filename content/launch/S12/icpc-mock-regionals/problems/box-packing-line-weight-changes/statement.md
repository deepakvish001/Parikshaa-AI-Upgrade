`n` parts stand in a row on a line. Part `i` has weight `w_i`. A packing arm puts them into boxes, and each box can hold a total weight of at most `C`.

The arm works on parts from left to right and keeps **one open box**. If the next part fits into the open box, it goes in. Otherwise the box is closed for ever and the part goes into a new box.

A **run from part `l`** starts with no open box, so part `l` opens box number 1.

Process `q` queries in order:

- `1 p x`: the weight of part `p` becomes `x`.
- `2 l r`: a run from part `l` packs the parts `l ... r`. How many boxes does it use?
- `3 l k`: a run from part `l` goes to the end of the line. Which part is the **first** one put into box number `k`? Answer `-1` if fewer than `k` boxes are used.

**Give the answers of the queries of kinds 2 and 3.**

Write the function `runPacker(C, w, queries)` (in Python and C: `run_packer`).
