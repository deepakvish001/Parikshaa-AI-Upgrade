Count the ordered pairs of posts whose rope leaves both parts of the ground large enough.

- The ground is a **convex polygon** with `n` posts at its corners, numbered `1` to `n` **counter-clockwise**. No three are on one line.
- A rope joins two different posts `i` and `j`.
- The **aircraft part** has the border from `i` counter-clockwise (`i, i+1, ..., j`, after `n` comes `1`) and back along the rope. The **public part** is the rest.
- Twice the aircraft part's area must be at least `P`, and twice the public part's at least `Q`. A rope along the fence leaves one part with area `0`.

**Count the ordered pairs `(i, j)` meeting both.** `(i, j)` and `(j, i)` are different.

Write the function `countRopes(x, y, p, q)` (in Python and C: `count_ropes`).
