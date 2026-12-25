The warden is putting new tiles in a narrow hostel corridor. The floor is a board of `2` rows and `n` columns of square cells.

The shop sells two shapes, as many as you like:

- a **bar** that covers two cells sharing a side,
- an **L tile** that covers three cells: any three cells of a `2 × 2` square.

Both shapes may be turned any way. Every cell must be covered exactly once and no tile may stick out.

**Count the different ways to tile the corridor, modulo `998244353`.** Two ways are different if some two cells lie under the same tile in one and not in the other.

Write the function `countLayouts(n)` (in Python and C: `count_layouts`).
