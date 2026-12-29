Count the diagonals of a convex polygon that split its inner integer points almost equally.

- `n` posts are the corners of a **convex** polygon, given counter-clockwise, each at a point with integer coordinates.
- There is one tuft of grass at **every** integer point of the polygon.
- A straight rope is tied between two posts that are **not neighbours**. It cuts the polygon into two parts.
- A part gets only the tufts **strictly inside** it. A tuft on the fence or on the rope counts for neither.

A rope is **fair** if the two counts differ by at most `d`.

**Count the fair ropes.** Rope `i` to `j` is the same as `j` to `i`.

Write the function `fairRopes(n, x, y, d)` (in Python and C: `fair_ropes`) that returns this count.
