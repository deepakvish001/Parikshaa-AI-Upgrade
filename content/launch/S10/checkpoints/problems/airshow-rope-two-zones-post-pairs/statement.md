The ground of an air show is a **convex polygon**. It has `n` fence posts at its corners, numbered `1` to `n` going **counter-clockwise**. No three posts are on one straight line.

The organisers tie one straight rope between two different posts `i` and `j`. The rope cuts the ground into two parts:

- the **aircraft part**: the part whose border goes from post `i` counter-clockwise (`i, i+1, ..., j`, after `n` comes `1`) and then back along the rope;
- the **public part**: everything else.

The aircraft part must have **twice its area** at least `P`, and the public part must have **twice its area** at least `Q`. A rope along the fence leaves one part with area `0`.

**Count the ordered pairs `(i, j)` that satisfy both needs.** `(i, j)` and `(j, i)` are different pairs: they swap the two parts.

Write the function `countRopes(x, y, p, q)` (in Python and C: `count_ropes`).
