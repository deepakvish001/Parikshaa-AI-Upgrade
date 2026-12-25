On the bicycle repair street, a wall has two hooks, at `(0, 0)` and at `(L, 0)`. The street side of the wall is `y > 0`, and `n` pegs are fixed there. Peg `i` is at `(x_i, y_i)`.

A tarpaulin for peg `i` is the triangle with the two hooks and that peg as its corners. Tarpaulin `A` **fits under** tarpaulin `B` if the peg of `A` is **strictly inside** the triangle of `B`. A peg on a side of the triangle is not inside.

**Choose as many tarpaulins as possible so that they can be ordered with each one fitting under the next. Print that largest number.**

Write the function `longestNest(L, x, y)` (in Python and C: `longest_nest`) that returns it.
