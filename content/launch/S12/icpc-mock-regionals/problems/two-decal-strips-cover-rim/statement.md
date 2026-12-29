**Count the ordered pairs `(i, j)` with `i ≠ j` such that `strips[i] + strips[j]` is a cyclic shift of `ring`.**

- `ring` is a circle of `L` letters, read clockwise from a mark.
- There are `n` strips. Strip `i` carries the word `strips[i]`.
- You stick strip `j` right after strip `i` and bend the joined piece around the rim. The pair **works** if the two cover the circle exactly, with no gap or overlap, and after turning the wheel suitably it reads like `ring`.
- Strips are never flipped or read backwards.
- Two strips with the same word are still different strips.
- A pair is counted once, even if several turns of the wheel match it.

Write the function `countPairs(ring, strips)` (in Python: `count_pairs`).
