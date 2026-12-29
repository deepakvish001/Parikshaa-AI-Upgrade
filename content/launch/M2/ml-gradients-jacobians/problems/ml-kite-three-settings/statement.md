Compute the Jacobian of a kite's position, the predicted move for small setting changes, and how far the prediction misses.

The settings are string length `L` (metres), angle above ground `u`, and compass angle `c` (from north towards east), both angles in **degrees**:

$$\text{east} = L \cos u \, \sin c, \quad \text{north} = L \cos u \, \cos c, \quad \text{height} = L \sin u$$

The **Jacobian** `J` has shape `(3, 3)`: rows east, north, height; columns `L`, `u`, `c`. Each entry is the exact slope in metres **per metre** of string or **per degree** of angle. For small changes $\Delta$:

$$\text{move} = J \, \Delta$$

**Write `kite_moves(settings, changes)`.** Both are float arrays of shape `(n, 3)`: row `i` holds `L, u, c` of kite `i`, and their changes.

**Return three float arrays:**

- `J` of shape `(n, 3, 3)`, at the settings before the change;
- `move` of shape `(n, 3)`, the predicted move;
- `miss` of length `n`, the straight distance between predicted and true position at `settings + changes`.

Do not change the inputs. The surrounding program reads the cases and prints the results.
