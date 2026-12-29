**Find how many different shapes there are, and how many patches have the most common shape.**

- A map is a grid of `n` rows and `m` columns. `#` is a marked square and `.` a plain square.
- A **patch** is a largest group of marked squares joined by their sides.
- Two patches have the **same shape** if one can be slid over the other to cover it exactly, after first turning it by 0, 90, 180 or 270 degrees.
- **Flipping it over (a mirror image) is not allowed.**

Write `patchShapes(map)` (in Python and C: `patch_shapes`) that returns these two numbers.
