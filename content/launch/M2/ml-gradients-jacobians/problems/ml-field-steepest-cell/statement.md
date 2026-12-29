From heights on a grid, compute east and north slopes at every point, and find the steepest point.

`H[i, j]` is the height at row `i`, column `j`. One column on is `dx` metres **east**; one row on is `dy` metres **north** (row 0 is the south edge).

The slope along a direction:

- with a neighbour on **both** sides: next height minus previous, divided by the distance between them;
- on the **end** of a row or column: the same with the point itself and its only neighbour;
- with only one point along that direction: `0`.

The **steepness** is

$$s = \sqrt{g_x^2 + g_y^2}$$

**Write `field_slopes(H, dx, dy)`.** `H` is a float array of shape `(r, c)`.

**Return four things:** `gx` (east slopes) and `gy` (north slopes), float arrays of shape `(r, c)`, then the row and column of the steepest point. Steepness values differing by less than `0.000000001` count as equal; take the smallest row, then smallest column. Do not change the inputs.

The surrounding program reads the cases and prints the results.
