From point matches, find the 3 × 3 matrix $H$ that maps a slanted photo to the flat plate.

A match says photo point `(x, y)` is plate point `(u, v)`:

$$(a, b, c) = H\,(x, y, 1), \quad u = \frac{a}{c}, \quad v = \frac{b}{c}$$

Matches are hand clicked, so with more than four no $H$ fits all. The answer is fixed by these rules.

1. **Rescale.** Shift the photo points to mean $(0, 0)$, then scale so their **mean distance** from $(0, 0)$ is $\sqrt{2}$. Do the same separately for plate points. Call the results $(x, y)$, $(u, v)$ in rule 2.
2. **Fit.** Among all $G$ whose nine numbers have squares adding to 1, take the one with smallest $\sum \left((u c - a)^2 + (v c - b)^2\right)$ over matches, with $(a, b, c) = G(x, y, 1)$.
3. **Undo.** Turn $G$ into the $H$ that works on the points as given.
4. **Size and sign.** Divide $H$ by the root of the sum of its nine squares, then pick its sign so $c > 0$ at the **first** photo point.

**Write `flatten_plate(photo, plate, ask)`.** `photo`, `plate` are `(n, 2)`, matched row by row; `ask` is `(m, 2)` more photo points. Return: `H`; a boolean array `(m,)`, true where $c > 0$; and the mapped points `(m, 2)`. A point with $c < 0$ lies beyond the plate plane's vanishing line; its row is `0, 0`. Do not change the inputs.
