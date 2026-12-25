A cycle factory prints a design on every wheel rim. The design is a circle of `L` letters, given as the string `ring` (read clockwise from a mark). The paint shop has `n` decal strips. Strip `i` carries the word `strips[i]`.

A worker takes strip `i`, then a **different** strip `j`, sticks `j` right after `i`, and bends the joined piece around the rim. The pair `(i, j)` **works** if the two strips cover the circle exactly, with no gap or overlap, and after turning the wheel suitably it reads like `ring`. In other words, `strips[i] + strips[j]` is a cyclic shift of `ring`. Strips are never flipped or read backwards.

**Count the ordered pairs `(i, j)` with `i ≠ j` that work.** Two strips with the same word are still different strips. A pair is counted once, even if several turns of the wheel match it.

Write the function `countPairs(ring, strips)` (in Python: `count_pairs`).
