A farmer has measured the height of his field on a grid of poles. `H[i, j]` is the height at pole row `i` and column `j`. Going one **column** on takes you `dx` metres **east**. Going one **row** on takes you `dy` metres **north** (row 0 is the southern edge). The two spacings may differ.

From these heights he wants the slope to the east and to the north at every pole:

- At a pole with a neighbour on **both** sides along that direction: the height of the next pole minus the height of the previous one, divided by the distance between those two.
- At a pole on the **end** of a row or column: the same with the pole itself and its only neighbour.
- If the field has a single pole along that direction: the slope is `0`.

The **steepness** of a pole is the length of its gradient:

$$s = \sqrt{g_x^2 + g_y^2}$$

**Write `field_slopes(H, dx, dy)`.** `H` is a float array of shape `(r, c)`. Return four things: `gx`, the east slopes, and `gy`, the north slopes, both float arrays of shape `(r, c)`; then the row and the column of the steepest pole. Steepness values that differ by less than `0.000000001` count as equal; among equal ones take the smallest row, then the smallest column. Do not change the inputs.

The program around your function reads the cases and prints the results.
