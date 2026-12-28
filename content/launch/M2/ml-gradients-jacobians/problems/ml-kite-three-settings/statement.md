A kite on a tight string is placed by three settings: the string length `L` in metres, the angle `u` of the string above the ground, and the compass angle `c`, which starts at north and turns towards east. Both angles are in **degrees**. Seen from the hand that holds the string, the kite is at

$$\text{east} = L \cos u \, \sin c, \quad \text{north} = L \cos u \, \cos c, \quad \text{height} = L \sin u$$

The **Jacobian** `J` of the position is a table of shape `(3, 3)`: rows are east, north, height; columns are `L`, `u`, `c`. Each entry is the exact slope of that row's value when only that column's setting moves, in metres **per metre** of string or metres **per degree** of angle.

If the settings change by a small $\Delta$, the Jacobian predicts the move:

$$\text{move} = J \, \Delta$$

**Write `kite_moves(settings, changes)`.** Both are float arrays of shape `(n, 3)`: row `i` holds `L, u, c` of kite `i`, and the change of each of the three. Return three float arrays:

- `J` of shape `(n, 3, 3)`, taken at the settings before the change,
- `move` of shape `(n, 3)`, the predicted move of each kite,
- `miss` of length `n`, the straight distance between the predicted new position and the true new position at `settings + changes`.

Do not change the inputs. The program around your function reads the cases and prints the results.
