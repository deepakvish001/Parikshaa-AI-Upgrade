A scooter's number plate is seen from the side, so its far end looks smaller. You know some matches: the point `(x, y)` of the photo is the point `(u, v)` of the flat plate. Find the 3 × 3 matrix $H$ that flattens the whole photo. It maps a point like this:

$$(a, b, c) = H\,(x, y, 1), \quad u = \frac{a}{c}, \quad v = \frac{b}{c}$$

The matches are clicked by hand, so with more than four of them no $H$ fits all. The answer is fixed by these rules.

1. **Rescale.** Shift the photo points so that their mean is $(0, 0)$, then multiply them by one number so that their **mean distance** from $(0, 0)$ is $\sqrt{2}$. Do the same, separately, for the plate points. Call the results $(x, y)$ and $(u, v)$ in rule 2.
2. **Fit.** Among all matrices $G$ whose nine numbers have squares that add up to 1, take the one with the smallest $\sum \left((u c - a)^2 + (v c - b)^2\right)$ over all matches, where $(a, b, c) = G(x, y, 1)$.
3. **Undo.** Turn $G$ into the matrix $H$ that works on the points as they were given.
4. **Fix size and sign.** Divide $H$ by the root of the sum of its nine squares. Then choose its sign so that $c > 0$ at the **first** photo point.

**Write `flatten_plate(photo, plate, ask)`.** `photo` and `plate` have shape `(n, 2)`, row by row the matches. `ask` has shape `(m, 2)`: more photo points. Return three arrays: `H`; a boolean array of shape `(m,)`, true where $c > 0$; and the mapped points, shape `(m, 2)`. A point with $c < 0$ lies beyond the line where the plate's plane vanishes; its row is `0, 0`. Do not change the inputs. The program around your function reads the cases and prints the results.
