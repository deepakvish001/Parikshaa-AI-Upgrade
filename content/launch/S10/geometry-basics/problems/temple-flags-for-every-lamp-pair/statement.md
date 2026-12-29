Add up twice the area of the triangle made by `(0, 0)` and every pair of points.

The points are `n` lamp posts at `(x[i], y[i])`, and a pillar stands at `(0, 0)`. For **every pair** of posts there is one triangular flag with its corners at the pillar and the two posts. Flags may overlap. If the pillar and both posts are on one straight line, the flag is empty and adds nothing.

**Return the sum of twice the areas of all flags.** (Twice the area is always a whole number.)

Write the function `totalCloth(x, y)` (in Python and C: `total_cloth`).
